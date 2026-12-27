// Compares Claude's follow-up with the answer key. Never sent to Claude or HubSpot.
// "practice" rows are for improving the prompt. Report only the "test" score.
const score = set => {
  const rows = $input.all().map(item => item.json).filter(r => r.check_set === set);
  const wrong = rows.filter(r => r.webinar_follow_up !== r.check_follow_up);
  return {
    json: {
      set,
      correct: rows.length - wrong.length,
      total: rows.length,
      mistakes: wrong.map(r => ({ question: r.question, claude: r.webinar_follow_up, answer_key: r.check_follow_up, summary: r.summary })),
    },
  };
};
return [score('practice'), score('test')];
