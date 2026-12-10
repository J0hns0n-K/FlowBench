import { evaluateEnquiryTrace } from './enquiry-trace.ts';

/** This one saved design choice, not a general follow-up policy or source authentication. */
export function readStudentLeaderChoice(value:unknown) {
  const object=(item:unknown):item is Record<string,unknown>=>item!==null&&typeof item==='object'&&!Array.isArray(item);
  if(!object(value)||value.schemaVersion!==1||value.sourceKind!=='user-selected-hypothetical-design-choice'||
    value.reportedOn!=='2026-12-03'||value.userStatementKo!=='리더 제보로 문의 종료'||value.userReasonKo!==null||
    value.choice!=='reported-stop-after-follow-up'||!object(value.reportLabels)||
    value.reportLabels.first!=='병원'||value.reportLabels.second!=='교실')throw new TypeError('Unsupported saved design choice.');
  const run=evaluateEnquiryTrace(value.input);
  const [peer,leader]=run.input.contacts;
  if(run.input.priorInformation!=='none'||run.contactCount!==2||
    peer?.target!=='peer'||!peer.specificDestinationReported||!peer.uncertaintyReported||peer.enquiryDurationSec!==null||
    leader?.target!=='leader'||!leader.specificDestinationReported||leader.uncertaintyReported||leader.enquiryDurationSec!==null||
    leader.followUpDisposition!=='reported-stop')throw new TypeError('Trace does not describe the selected hypothetical choice.');
  const expectedKeys=['finalState','closureBasis','enquiryEnded','contactCount','enquiryTotalSec',
    'knownEnquirySubtotalSec','unknownDurationCount','independentVerification'] as const;
  const expected=value.expected;
  if(!object(expected)||Object.keys(expected).length!==expectedKeys.length||
    expectedKeys.some(key=>expected[key]!==run[key])) {
    throw new TypeError('Saved expectations do not match the calculation.');
  }
  return {run,reportLabels:{first:'병원',second:'교실'}};
}
