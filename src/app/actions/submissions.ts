'use server';

import pdf from 'pdf-parse';

export async function parseResumeAction(formData: FormData) {
  const file = formData.get('resume') as File;
  if (!file) return { error: 'No file provided' };

  // Performance/Security safeguard: Only parse files under 5MB to prevent server hangs
  if (file.size > 5 * 1024 * 1024) {
    return { error: 'File too large for server-side parsing (limit 5MB)' };
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const data = await pdf(buffer);
    return { text: data.text };
  } catch (error) {
    console.error('PDF parsing error:', error);
    return { error: 'Failed to parse PDF' };
  }
}

export async function sendSlackNotification(type: 'consultant' | 'associate' | 'faculty', data: any) {
  const webhookUrl = 
    type === 'consultant' ? process.env.SLACK_WEBHOOK_CONSULTANT :
    type === 'associate' ? process.env.SLACK_WEBHOOK_ASSOCIATE :
    process.env.SLACK_WEBHOOK_FACULTY;

  if (!webhookUrl) {
    console.warn(`Slack webhook URL for ${type} not configured.`);
    return;
  }

  let blocks: any[] = [];

  if (type === 'consultant') {
    blocks = [
      {
        type: "section",
        text: { type: "mrkdwn", text: `🎓 *New Consultant Application — 1911 Consulting*` }
      },
      {
        type: "section",
        fields: [
          { type: "mrkdwn", text: `*Name:*\n${data.fullName}` },
          { type: "mrkdwn", text: `*Email:*\n${data.ncsuEmail}` },
          { type: "mrkdwn", text: `*Year:*\n${data.year}` },
          { type: "mrkdwn", text: `*Major:*\n${data.major}` },
          { type: "mrkdwn", text: `*GPA:*\n${data.gpa || 'N/A'}` },
          { type: "mrkdwn", text: `*Hours/week:*\n${data.hoursPerWeek}` }
        ]
      },
      {
        type: "section",
        text: { 
          type: "mrkdwn", 
          text: `*Skills Self-Assessment:*\n` +
                `Data Analysis: ${'⭐'.repeat(data.skillsRatings.analysis)} (${data.skillsRatings.analysis}/5)\n` +
                `Presentations: ${'⭐'.repeat(data.skillsRatings.decks)} (${data.skillsRatings.decks}/5)\n` +
                `Writing: ${'⭐'.repeat(data.skillsRatings.writing)} (${data.skillsRatings.writing}/5)\n` +
                `Client Comms: ${'⭐'.repeat(data.skillsRatings.client)} (${data.skillsRatings.client}/5)\n` +
                `Project Mgmt: ${'⭐'.repeat(data.skillsRatings.project)} (${data.skillsRatings.project}/5)`
        }
      },
      { type: "divider" },
      {
        type: "section",
        text: { type: "mrkdwn", text: `*Why 1911?*\n${data.answers.why1911.substring(0, 500)}...` }
      },
      {
        type: "section",
        text: { type: "mrkdwn", text: `📄 *Resume Summary (extracted text):*\n\`\`\`${data.resumeText?.substring(0, 2000) || 'No text extracted'}\`\`\`` }
      },
      {
        type: "context",
        elements: [
          { type: "mrkdwn", text: `*Heard via:* ${data.heardFrom} | *Submitted:* ${new Date().toLocaleString()}` }
        ]
      }
    ];
  } else if (type === 'associate') {
    blocks = [
      {
        type: "section",
        text: { type: "mrkdwn", text: `📋 *New Associate Application — 1911 Consulting*` }
      },
      {
        type: "section",
        fields: [
          { type: "mrkdwn", text: `*Name:*\n${data.fullName}` },
          { type: "mrkdwn", text: `*Email:*\n${data.ncsuEmail}` },
          { type: "mrkdwn", text: `*Year:*\n${data.year}` },
          { type: "mrkdwn", text: `*Major:*\n${data.major}` }
        ]
      },
      {
        type: "section",
        text: { type: "mrkdwn", text: `*Most Interested In:*\n${data.interests.map((i: string) => `✅ ${i}`).join('\n')}` }
      },
      { type: "divider" },
      {
        type: "section",
        text: { type: "mrkdwn", text: `*Goal this semester:*\n${data.goal}` }
      },
      {
        type: "section",
        text: { type: "mrkdwn", text: `*Resume:*\n${data.resumeText ? 'Uploaded' : 'None'}` }
      },
      {
        type: "context",
        elements: [
          { type: "mrkdwn", text: `*Heard via:* ${data.heardFrom} | *Submitted:* ${new Date().toLocaleString()}` }
        ]
      }
    ];
    if (data.resumeText) {
      blocks.push({
        type: "section",
        text: { type: "mrkdwn", text: `📄 *Resume Summary:*\n\`\`\`${data.resumeText.substring(0, 1500)}...\`\`\`` }
      });
    }
  } else {
    blocks = [
      {
        type: "section",
        text: { type: "mrkdwn", text: `🏛️ *New Faculty Project Request — 1911 Consulting*` }
      },
      {
        type: "section",
        fields: [
          { type: "mrkdwn", text: `*Submitted by:*\n${data.fullName}` },
          { type: "mrkdwn", text: `*Department:*\n${data.department}` },
          { type: "mrkdwn", text: `*Project Title:*\n${data.projectTitle}` },
          { type: "mrkdwn", text: `*Timeline:*\n${data.deadline}` }
        ]
      },
      { type: "divider" },
      {
        type: "section",
        text: { type: "mrkdwn", text: `*Problem to solve:*\n${data.problem.substring(0, 1000)}...` }
      },
      {
        type: "section",
        text: { type: "mrkdwn", text: `*Success definition:*\n${data.success.substring(0, 500)}...` }
      }
    ];
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ blocks })
    });
  } catch (error) {
    console.error('Slack notification error:', error);
  }
}
