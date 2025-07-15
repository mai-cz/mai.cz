import { QuickFunction, FormField, FormData } from '../../types';
import { Users } from 'lucide-react';

export const teamKomunikaceFunction: QuickFunction = {
  id: 'team-komunikace',
  title: 'Team komunikace',
  description: 'Efektivní týmová komunikace, meetingy a leadership nástroje pro lepší produktivitu',
  icon: <Users className="w-4 h-4" />,
  category: 'podnikatelé',
  tier: 'medium',
  badge: 'Leadership',
  useCaseRelevance: ['team_lead', 'manager', 'ceo', 'hr', 'komunikace'],
  formFields: [
    {
      id: 'typ_komunikace',
      type: 'select',
      label: 'Typ komunikace',
      placeholder: 'Vyberte typ komunikačního nástroje',
      required: true,
      options: [
        { label: 'Team meeting agenda', value: 'meeting_agenda' },
        { label: 'One-on-one meeting struktura', value: 'one_on_one' },
        { label: 'Performance review', value: 'performance_review' },
        { label: 'Feedback delivery', value: 'feedback' },
        { label: 'Difficult conversation', value: 'difficult_conversation' },
        { label: 'Team announcement', value: 'announcement' },
        { label: 'Project kick-off', value: 'project_kickoff' },
        { label: 'Sprint planning', value: 'sprint_planning' },
        { label: 'Konflikt resolution', value: 'conflict_resolution' },
        { label: 'Team building aktivita', value: 'team_building' },
        { label: 'Change management', value: 'change_management' },
        { label: 'Email komunikace', value: 'email_communication' }
      ]
    },
    {
      id: 'velikost_týmu',
      type: 'select',
      label: 'Velikost týmu',
      placeholder: 'Kolik lidí je v týmu?',
      required: true,
      options: [
        { label: 'Malý tým (2-5 lidí)', value: 'small' },
        { label: 'Střední tým (6-15 lidí)', value: 'medium' },
        { label: 'Velký tým (16-30 lidí)', value: 'large' },
        { label: 'Department (30+ lidí)', value: 'department' }
      ]
    },
    {
      id: 'typ_týmu',
      type: 'select',
      label: 'Typ týmu',
      placeholder: 'Jaký typ týmu vedete?',
      options: [
        { label: 'Development tým', value: 'development' },
        { label: 'Marketing tým', value: 'marketing' },
        { label: 'Sales tým', value: 'sales' },
        { label: 'Product tým', value: 'product' },
        { label: 'Design tým', value: 'design' },
        { label: 'Customer support', value: 'support' },
        { label: 'Operations tým', value: 'operations' },
        { label: 'Cross-functional tým', value: 'cross_functional' },
        { label: 'Remote tým', value: 'remote' },
        { label: 'Hybrid tým', value: 'hybrid' }
      ]
    },
    {
      id: 'kontext_situace',
      type: 'textarea',
      label: 'Kontext a situace',
      placeholder: 'Popište kontext: o čem chcete komunikovat, jaká je situace, background...',
      required: true
    },
    {
      id: 'cíle_komunikace',
      type: 'textarea',
      label: 'Cíle komunikace',
      placeholder: 'Čeho chcete dosáhnout? Jaké jsou očekávané výsledky?',
      required: true
    },
    {
      id: 'audience_týmu',
      type: 'select',
      label: 'Audience v týmu',
      placeholder: 'S kým komunikujete?',
      options: [
        { label: 'Celý tým', value: 'whole_team' },
        { label: 'Senioři/Leadové pozice', value: 'seniors' },
        { label: 'Junior/Mid-level', value: 'juniors' },
        { label: 'Konkrétní role/funkce', value: 'specific_role' },
        { label: 'Remote members', value: 'remote_members' },
        { label: 'Stakeholders', value: 'stakeholders' },
        { label: 'Cross-department', value: 'cross_department' }
      ]
    },
    {
      id: 'urgentnost',
      type: 'select',
      label: 'Urgentnost/Priorita',
      placeholder: 'Jak urgentní je komunikace?',
      options: [
        { label: 'Kritické (okamžitě)', value: 'critical' },
        { label: 'Vysoká (dnes/zítra)', value: 'high' },
        { label: 'Střední (tento týden)', value: 'medium' },
        { label: 'Nízká (routine)', value: 'low' }
      ]
    },
    {
      id: 'formát_komunikace',
      type: 'select',
      label: 'Preferovaný formát',
      placeholder: 'Jak chcete komunikovat?',
      options: [
        { label: 'Face-to-face meeting', value: 'face_to_face' },
        { label: 'Video call/Zoom', value: 'video_call' },
        { label: 'Email', value: 'email' },
        { label: 'Slack/Teams message', value: 'instant_message' },
        { label: 'Prezentace/Slides', value: 'presentation' },
        { label: 'Workshop/Training', value: 'workshop' },
        { label: 'Písemný dokument', value: 'document' }
      ]
    },
    {
      id: 'challenge_problémy',
      type: 'textarea',
      label: 'Specifické výzvy/problémy',
      placeholder: 'Jaké konkrétní problémy řešíte? Resistance, konflikty, nedorozumění...?'
    },
    {
      id: 'časový_rámec',
      type: 'select',
      label: 'Časový rámec',
      placeholder: 'Jak dlouho máte na komunikaci?',
      options: [
        { label: '15-30 minut (rychlý sync)', value: 'quick' },
        { label: '1 hodina (standard meeting)', value: 'standard' },
        { label: '2-3 hodiny (workshop)', value: 'extended' },
        { label: 'Půl dne (training/planning)', value: 'half_day' },
        { label: 'Ongoing komunikace', value: 'ongoing' }
      ]
    },
    {
      id: 'expected_outcomes',
      type: 'textarea',
      label: 'Očekávané výsledky',
      placeholder: 'Co by mělo být výsledkem komunikace? Decisions, action items, alignment...?'
    },
    {
      id: 'komunikační_styl',
      type: 'select',
      label: 'Komunikační styl',
      placeholder: 'Jaký styl preferujete?',
      options: [
        { label: 'Direktivní (clear instructions)', value: 'directive' },
        { label: 'Kolaborativní (diskuse)', value: 'collaborative' },
        { label: 'Podporující (motivační)', value: 'supportive' },
        { label: 'Analytický (data-driven)', value: 'analytical' },
        { label: 'Kreativní (brainstorming)', value: 'creative' },
        { label: 'Diplomatický (sensitive topics)', value: 'diplomatic' }
      ]
    },
    {
      id: 'kultura_týmu',
      type: 'select',
      label: 'Kultura týmu',
      placeholder: 'Jaká je kultura vašeho týmu?',
      options: [
        { label: 'Formální/Corporate', value: 'formal' },
        { label: 'Neformální/Startup', value: 'informal' },
        { label: 'Hierarchická', value: 'hierarchical' },
        { label: 'Flat organization', value: 'flat' },
        { label: 'High-performance', value: 'high_performance' },
        { label: 'Učící se organizace', value: 'learning' }
      ]
    }
  ],
  generatePrompt: (inputs) => {
    const {
      typ_komunikace,
      velikost_týmu,
      typ_týmu,
      kontext_situace,
      cíle_komunikace,
      audience_týmu,
      urgentnost,
      formát_komunikace,
      challenge_problémy,
      časový_rámec,
      expected_outcomes,
      komunikační_styl,
      kultura_týmu
    } = inputs;

    let prompt = `Vytvoř efektivní komunikační strategii a strukturu.

**Typ komunikace:** ${typ_komunikace}
**Tým:** ${velikost_týmu}, ${typ_týmu || 'obecný'}
**Formát:** ${formát_komunikace || 'flexibilní'}
**Časový rámec:** ${časový_rámec || 'standardní'}
**Styl:** ${komunikační_styl || 'vyvážený'}
**Urgentnost:** ${urgentnost || 'střední'}

**KONTEXT A SITUACE**
${kontext_situace}

**KOMUNIKAČNÍ CÍLE**
${cíle_komunikace}

${expected_outcomes ? `**Očekávané výsledky:** ${expected_outcomes}` : ''}

${challenge_problémy ? `**Specifické výzvy:** ${challenge_problémy}` : ''}

**KOMUNIKAČNÍ STRUKTURA:**`;

    if (typ_komunikace === 'meeting_agenda') {
      prompt += `

**MEETING AGENDA TEMPLATE**

**Meeting Info:**
- Datum/čas: [TBD]
- Účastníci: ${audience_týmu || 'Tým'}
- Délka: ${časový_rámec}
- Lokace/Platform: [TBD]

**Agenda Items:**
1. **Check-in & Updates** (10 min)
   - Quick status updates
   - Prioritní announcements

 2. **Main Topics** (podle cílů)
    ${cíle_komunikace ? `- ${typeof cíle_komunikace === 'string' ? cíle_komunikace.split('.')[0] : cíle_komunikace}` : '- [Hlavní téma]'}
   
3. **Discussion & Decisions** (20-30 min)
   - Open floor pro input
   - Decision points
   
4. **Action Items & Next Steps** (10 min)
   - Assign ownership
   - Set deadlines
   - Next meeting date

**Meeting Rules:**
- Start/end on time
- Come prepared
- One conversation at a time
- Focus on outcomes`;
    }

    if (typ_komunikace === 'one_on_one') {
      prompt += `

**ONE-ON-ONE MEETING STRUKTURA**

**Příprava před meetingem:**
- Review previous notes
- Připrav otázky a topics
- Set up private space

**Meeting Flow (45-60 min):**

**1. Personal Check-in** (5-10 min)
- How are you doing personally?
- Work-life balance check
- Any personal updates?

**2. Work Progress & Challenges** (15-20 min)
- Current projects status
- Obstacles a blockers
- Wins a achievements
- Resource needs

**3. Professional Development** (10-15 min)
- Career goals discussion
- Skill development areas
- Learning opportunities
- Growth planning

**4. Feedback Exchange** (10-15 min)
- Performance feedback
- Managerial feedback request
- Team dynamics
- Process improvements

**5. Planning & Next Steps** (5-10 min)
- Priorities for next period
- Support needed
- Schedule next meeting

**Key Questions to Ask:**
- What's going well for you?
- What's challenging right now?
- How can I better support you?
- What would you like to see change?`;
    }

    if (typ_komunikace === 'performance_review') {
      prompt += `

**PERFORMANCE REVIEW STRUKTURA**

**Pre-Review Preparation:**
- Gather performance data
- Review goals a objectives
- Collect 360 feedback
- Prepare specific examples

**Review Meeting Flow:**

**1. Opening & Context Setting** (10 min)
- Purpose a process explanation
- Create safe environment
- Set expectations

**2. Self-Assessment Discussion** (15 min)
- Employee's self-evaluation
- Perceived strengths
- Areas for improvement
- Achievement highlights

**3. Manager Assessment** (20 min)
- Performance against goals
- Specific examples (positive & improvement)
- Skills demonstration
- Team collaboration

**4. Development Planning** (15 min)
- Growth opportunities
- Skill development needs
- Career path discussion
- Training recommendations

**5. Goal Setting** (15 min)
- Next period objectives
- SMART goals creation
- Success metrics
- Timeline establishment

**6. Closing & Follow-up** (5 min)
- Summary of discussion
- Next steps clarity
- Follow-up schedule`;
    }

    if (typ_komunikace === 'feedback') {
      prompt += `

**FEEDBACK DELIVERY FRAMEWORK**

**SBI Model (Situation-Behavior-Impact):**

**Situation:** Konkrétní kontext
"During yesterday's client presentation..."

**Behavior:** Observable actions
"You interrupted the client three times..."

**Impact:** Effect on others/results
"This made the client seem frustrated and we lost the opportunity to understand their needs..."

**Delivery Approach:**
1. **Choose Right Time & Place**
   - Private setting
   - Soon after incident
   - When both calm

2. **Start Positively**
   - Acknowledge strengths
   - Show care for person

3. **Be Specific & Objective**
   - Use concrete examples
   - Avoid generalizations
   - Focus on behavior, not personality

4. **Listen Actively**
   - Ask for their perspective
   - Show empathy
   - Clarify understanding

5. **Collaborate on Solutions**
   - Ask for their ideas first
   - Offer support
   - Set clear expectations

6. **Follow Up**
   - Check progress
   - Provide ongoing support
   - Recognize improvements`;
    }

    if (typ_komunikace === 'difficult_conversation') {
      prompt += `

**DIFFICULT CONVERSATION STRUKTURA**

**Preparation Phase:**
- Define specific issue
- Gather facts (not assumptions)
- Plan desired outcome
- Anticipate reactions
- Choose neutral location

**Conversation Flow:**

**1. Opening** (5 min)
- State purpose clearly
- Set collaborative tone
- "I'd like to discuss... because..."

**2. Share Your Story** (10 min)
- Present facts objectively
- Express your feelings
- Explain impact
- Avoid blame language

**3. Ask for Their Story** (15 min)
- "Help me understand your perspective"
- Listen without defending
- Ask clarifying questions
- Show empathy

**4. Explore Together** (15 min)
- Find common ground
- Identify root causes
- Brainstorm solutions
- Focus on future

**5. Plan Action** (10 min)
- Agree on next steps
- Set timeline
- Define success metrics
- Schedule follow-up

**Communication Tips:**
- Use "I" statements
- Stay calm and respectful
- Focus on behavior, not character
- Be curious, not judgmental
- Find win-win solutions`;
    }

    if (typ_komunikace === 'announcement') {
      prompt += `

**TEAM ANNOUNCEMENT STRUKTURA**

**Message Structure:**

**1. Context & Why** (Opening)
- Background information
- Reason for announcement
- Importance explanation

**2. What's Happening** (Core Message)
- Clear, specific information
- Key details
- Timeline

**3. Impact on Team** (Relevance)
- How it affects daily work
- Changes to expect
- Benefits/challenges

**4. Next Steps** (Action)
- What team needs to do
- Resources available
- Timeline for changes

**5. Q&A & Support** (Closing)
- Open for questions
- Support channels
- Follow-up communication

**Delivery Tips:**
- Start with most important info
- Use clear, simple language
- Be transparent about unknowns
- Address concerns proactively
- Provide multiple communication channels`;
    }

    if (typ_komunikace === 'project_kickoff') {
      prompt += `

**PROJECT KICK-OFF MEETING AGENDA**

**Meeting Objectives:**
- Align team on project vision
- Clarify roles a responsibilities
- Establish communication protocols
- Set timeline a milestones

**Agenda Structure:**

**1. Project Overview** (15 min)
- Project goals a objectives
- Success criteria
- Business context
- Expected outcomes

**2. Scope & Requirements** (20 min)
- Detailed scope review
- Key deliverables
- Constraints a assumptions
- Risk factors

**3. Team & Roles** (15 min)
- Team member introductions
- Role clarification
- RACI matrix
- Decision-making authority

**4. Timeline & Milestones** (20 min)
- Project timeline
- Key milestones
- Dependencies
- Critical path

**5. Communication Plan** (10 min)
- Meeting cadence
- Reporting structure
- Communication tools
- Escalation process

**6. Tools & Resources** (10 min)
- Project management tools
- File sharing
- Development environments
- Access requirements

**7. Q&A & Next Steps** (10 min)
- Address questions
- Immediate action items
- First milestone planning
- Next meeting schedule`;
    }

    prompt += `

**FOLLOW-UP ACTIONS:**
- Document key decisions
- Send meeting summary
- Track action items
- Schedule follow-ups
- Monitor progress

**COMMUNICATION BEST PRACTICES:**

**Pre-Communication:**
- Prepare thoroughly
- Set clear objectives
- Choose right timing
- Consider audience needs

**During Communication:**
- Stay focused on goals
- Listen actively
- Be empathetic
- Encourage participation
- Summarize key points

**Post-Communication:**
- Follow up promptly
- Document decisions
- Track action items
- Provide ongoing support
- Measure effectiveness

**Tone & Style Guidelines:**
${komunikační_styl ? `Adopted style: ${komunikační_styl}` : 'Professional yet approachable'}
${kultura_týmu ? `Team culture: ${kultura_týmu}` : 'Adapt to team culture'}

- Be authentic and genuine
- Show respect for all participants
- Use inclusive language
- Be solution-focused
- Maintain confidentiality when appropriate

**Success Metrics:**
- Clear understanding achieved
- Engagement level high
- Action items defined
- Timeline established
- Positive team response`;

    if (challenge_problémy) {
      prompt += `

**ADDRESSING SPECIFIC CHALLENGES:**
${challenge_problémy}

**Mitigation Strategies:**
- Address concerns directly
- Provide additional context
- Offer support resources
- Follow up individually if needed
- Adjust approach based on feedback`;
    }

    prompt += `

**COMMUNICATION CHECKLIST:**
□ Objective clearly defined
□ Audience appropriately identified
□ Message structured logically
□ Time allocated appropriately
□ Follow-up plan established
□ Success metrics defined
□ Feedback mechanism in place

Přizpůsob komunikaci podle kultury týmu (${kultura_týmu || 'universal'}) a zachovej ${komunikační_styl || 'professional'} přístup.`;

    return prompt;
  }
}; 