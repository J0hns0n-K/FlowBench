import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evaluateEnquiryTrace} from '../src/enquiry-trace.ts';
import {replayEnquiryTrace} from '../src/enquiry-trace-replay.ts';
import {enquiryTraceCsv} from '../src/enquiry-trace-csv.ts';
import {readStudentLeaderChoice} from '../src/student-leader-choice.ts';

const savedChoice=()=>JSON.parse(readFileSync(new URL('../data/student-leader-closure-choice-2026-12-03.json',import.meta.url),'utf8'));

test('saved-choice loader preserves the selected input and does not mutate the source',()=>{
  const source=savedChoice(),snapshot=structuredClone(source);
  assert.deepEqual(readStudentLeaderChoice(source).run,evaluateEnquiryTrace(source.input));
  assert.deepEqual(source,snapshot);
});

test('other valid reported-stop traces cannot acquire the student-choice attribution',()=>{
  for(const change of [
    (s:any)=>{s.input.contacts[1].target='dormitory-supervisor';},
    (s:any)=>{s.input.contacts[0].specificDestinationReported=false;},
    (s:any)=>{s.input.contacts[1].enquiryDurationSec=12;},
  ]){
    const source=savedChoice();change(source);
    assert.equal(evaluateEnquiryTrace(source.input).finalState,'reported-stop-after-follow-up');
    assert.throws(()=>readStudentLeaderChoice(source));
  }
});

test('malformed records and changed labels, attribution or expected evidence are rejected',()=>{
  for(const value of [null,[],{},
    {...savedChoice(),reportLabels:{first:'병원',second:'카페'}},
    {...savedChoice(),userReasonKo:'invented reason'},
    {...savedChoice(),expected:{...savedChoice().expected,independentVerification:'verified'}},
    {...savedChoice(),expected:{}},
  ])assert.throws(()=>readStudentLeaderChoice(value));
});

test('student-selected leader closure survives core, JSON replay and CSV without upgrading evidence or unknown times',()=>{
  const choice=JSON.parse(readFileSync(new URL('../data/student-leader-closure-choice-2026-12-03.json',import.meta.url),'utf8'));
  assert.equal(choice.sourceKind,'user-selected-hypothetical-design-choice');
  assert.equal(choice.userReasonKo,null);
  const run=evaluateEnquiryTrace(choice.input);
  for(const [key,value] of Object.entries(choice.expected))assert.deepEqual(run[key as keyof typeof run],value);
  assert.deepEqual(run.events.map(event=>event.stateAfter),['follow-up-required','reported-stop-after-follow-up']);
  assert.equal(run.laterStoppingRuleValidation,'not-established');
  const record={...run,generatedAt:'2026-12-03T00:00:00.000Z',sourceRevision:null,sourceFingerprint:null};
  assert.equal(replayEnquiryTrace(JSON.stringify(record)).matchesStoredCalculation,true);
  const [header,...rows]=enquiryTraceCsv(record).trimEnd().split('\r\n');
  const keys=header!.split(',');
  const summary=Object.fromEntries([...rows[0]!.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g)]
    .map((match,index)=>[keys[index]!,JSON.parse(match[1]!.replaceAll('""','"'))]));
  assert.equal(rows.length,3);assert.equal(summary.enquiry_total_sec,null);assert.equal(summary.unknown_duration_count,2);
  assert.equal(summary.final_state,choice.choice);assert.equal(summary.independent_verification,'not-established');
  assert.deepEqual(evaluateEnquiryTrace(summary.input),run);
  const unrecorded=structuredClone(choice.input);unrecorded.contacts[1].followUpDisposition='not-recorded';
  assert.equal(evaluateEnquiryTrace(unrecorded).enquiryEnded,null);
});
