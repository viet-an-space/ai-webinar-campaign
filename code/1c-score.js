// Compares Claude's segment with the answer key. Never sent to Claude or HubSpot.
const rows = $input.all().map(item => item.json);
const wrong = rows.filter(r => r.segment !== r.check_segment);
return [{
  json: {
    correct: rows.length - wrong.length,
    total: rows.length,
    percent: Math.round(100 * (rows.length - wrong.length) / rows.length),
    mistakes: wrong.map(r => ({ email: r.email, message: r.message, claude: r.segment, answer_key: r.check_segment, reason: r.reason })),
  },
}];
