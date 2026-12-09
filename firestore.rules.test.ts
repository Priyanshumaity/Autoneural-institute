import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesPath = path.resolve(process.cwd(), 'DRAFT_firestore.rules');
const finalRulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');

function loadRulesText(): string {
  if (fs.existsSync(finalRulesPath)) {
    return fs.readFileSync(finalRulesPath, 'utf-8');
  }
  return fs.readFileSync(rulesPath, 'utf-8');
}

test('Firestore rules enforce default deny and rules_version 2', () => {
  const rules = loadRulesText();
  assert.match(rules, /rules_version\s*=\s*'2';/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
});

test('Firestore rules enforce email_verified check to prevent email spoofing', () => {
  const rules = loadRulesText();
  assert.match(rules, /request\.auth\.token\.email_verified == true/);
  assert.match(rules, /maitypriyanshu998@gmail\.com/);
});

test('Firestore rules cover every collection declared in firebase-blueprint.json', () => {
  const rules = loadRulesText();
  const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf-8'));
  const collections = Object.keys(blueprint.firestore);
  for (const colPath of collections) {
    const baseSegment = colPath.split('/')[1];
    assert.ok(
      rules.includes(`match /${baseSegment}/`),
      `Missing match block for collection /${baseSegment}/`
    );
  }
});

test('PII collections (/registrations and /webinar_access) restrict read to isAdmin()', () => {
  const rules = loadRulesText();
  const regBlock = rules.slice(rules.indexOf('match /registrations/{registrationId}'));
  assert.match(regBlock, /allow get: if isValidId\(registrationId\) && isAdmin\(\);/);
  assert.match(regBlock, /allow list: if isAdmin\(\)/);

  const accessStart = rules.indexOf('match /webinar_access/{accessId}');
  const accessEnd = rules.indexOf('match /trainers/{trainerId}');
  const accessBlock = rules.slice(accessStart, accessEnd);
  assert.match(accessBlock, /allow get: if isValidId\(accessId\) && isAdmin\(\);/);
  assert.match(accessBlock, /allow list: if false;/);
});

test('Every write enforces validation blueprints, path ID hardening, and strict key allowlists', () => {
  const rules = loadRulesText();
  assert.match(rules, /function isValidId\(id\)/);
  assert.match(rules, /function isValidWebinarConfig\(data\)/);
  assert.match(rules, /function isValidWebinarAccess\(data\)/);
  assert.match(rules, /function isValidTrainerProfile\(data\)/);
  assert.match(rules, /function isValidBonusResource\(data\)/);
  assert.match(rules, /function isValidRegistrationMirror\(data\)/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly\(/);
  assert.match(rules, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rules, /incoming\(\)\.updatedAt == request\.time/);
});
