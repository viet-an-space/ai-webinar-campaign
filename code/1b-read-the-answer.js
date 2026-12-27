// Puts Claude's answer next to the right person.
// If the answer is missing or broken, the person is marked "Check" and gets no email.

const people = $('Clean the list').all().map(item => item.json);

return $input.all().map((item, i) => {
  const { ask, ...person } = people[i];
  let answer = { segment: 'Check', reason: 'No usable answer from Claude' };
  if (item.json.stop_reason === 'end_turn') {
    const text = item.json.content.find(block => block.type === 'text')?.text;
    try { answer = JSON.parse(text); } catch (error) { /* keep "Check" */ }
  }
  return {
    json: {
      ...person,
      ...answer,
      hubspot: {
        inputs: [{
          id: person.email,
          idProperty: 'email',
          properties: {
            email: person.email,
            firstname: person.first_name,
            lastname: person.last_name,
            jobtitle: person.job_title,
            company: person.company,
            webinar_segment: answer.segment,
            webinar_status: 'Invite',
          },
        }],
      },
    },
  };
});
