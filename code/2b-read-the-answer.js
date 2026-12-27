// Puts Claude's answer next to the right person.
// If the answer is missing or broken, a person reviews it and no email goes out.

const people = $('Asked something?').all(0).map(item => item.json);

return $input.all().map((item, i) => {
  const { ask, ...person } = people[i];
  let answer = { follow_up: 'Review', summary: 'No usable answer from Claude', draft_reply: '' };
  if (item.json.stop_reason === 'end_turn') {
    const text = item.json.content.find(block => block.type === 'text')?.text;
    try { answer = JSON.parse(text); } catch (error) { /* keep "Review" */ }
  }
  // A stranger's text must not be able to put a link into a reply that sales will send.
  answer.draft_reply = answer.draft_reply.replace(/(https?:\/\/|www\.)\S+/gi, '[link removed]');
  const note = [`They wrote: ${person.question}`, `Summary: ${answer.summary}`];
  if (answer.follow_up === 'Call') note.push(`Draft reply (check before sending): ${answer.draft_reply}`);
  return {
    json: {
      ...person,
      summary: answer.summary,
      draft_reply: answer.draft_reply,
      webinar_follow_up: answer.follow_up,
      webinar_ai_note: note.join('\n\n'),
    },
  };
});
