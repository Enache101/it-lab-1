(() => {
  const topics = [
    ['idea','Business idea','Northbridge Town Council commissions ParkRide from VeloTech to provide a fictional e-bike hire service for short trips.',[
      ['case','Business Case','The lesson assumes £400,000 over nine months and £60,000 annual hire revenue before operating costs. The Board checks whether the benefits still justify the investment.'],
      ['benefits','Benefits','Year-one targets are 1,000 registered users and 10% fewer short car trips. Define the baseline and measurement method before evaluating benefits.']
    ],[['case','The business idea needs a case for investment'],['closure','Benefits continue to be measured after closure']]],
    ['people','People and team formation','The Council represents the commissioning organisation. VeloTech represents the supplier. The lesson assigns responsibilities and does not specify how the individuals first met.',[
      ['board','Project Board','The Council Transport Director is the Executive. The Head of Community Services is the Senior User. The VeloTech Operations Manager is the Senior Supplier.'],
      ['priya','Priya Shah','Priya is the Project Manager. She manages daily work within delegated authority and reports forecasts to the Board.'],
      ['teams','Delivery teams','Installation and app leads manage their teams and deliver agreed Work Packages. Riders and other stakeholders can contribute feedback.']
    ],[['monitoring','The Board receives forecasts and decides on exceptions'],['quality','User and supplier interests shape acceptance']]],
    ['initiation','Initiation','Appoint key roles, clarify why ParkRide is worthwhile and agree what needs to be delivered before committing to detailed delivery.',[
      ['pid','Project Initiation Documentation','Agree the business justification, controls, responsibilities and project plan. The Board uses this information to decide whether to authorise the project.']
    ],[['scope','Initiation establishes project boundaries'],['planning','Initiation provides a basis for planning']]],
    ['method','Methodology selection','The case teaches PRINCE2 governance. The source does not specify an Agile or Waterfall delivery decision for ParkRide.',[
      ['agile','Agile and Scrum','Illustrative option: trial parts of the hire app in small increments and use rider feedback to adapt. Scrum could organise this work into Sprints.'],
      ['waterfall','Waterfall','Illustrative option: approve station requirements and design before construction when physical dependencies and requirements are stable.'],
      ['kanban','Kanban','Illustrative option: limit work in progress on app testing so teams can see and resolve bottlenecks.']
    ],[['scope','Scope and dependencies inform the delivery approach'],['quality','Feedback can change how the team tests the service']]],
    ['scope','Scope and products','Scope sets the boundaries of what a project will deliver and the work needed to deliver it. ParkRide’s agreed products are 50 e-bikes, five docking stations and an app.',[
      ['change','Sixth-station request','The lesson asks students to assess a request for a sixth station against scope, cost, time, quality, benefits and risk before an authorised decision.'],
      ['impact','Explore a change','Illustrative scenario: a sixth station could require more installation time and budget, change resource availability and add tests. Recheck expected benefits and risks before deciding.']
    ],[['planning','Approved changes can alter the plan'],['quality','Product descriptions inform acceptance tests']]],
    ['planning','Planning','Use project and stage plans to agree resources, dependencies, timings and costs. Illustrative stages include initiation, stations, app pilot and launch.',[
      ['packages','Work Packages','Agree the products, controls and reporting with the team responsible for delivering each package.'],
      ['risks','Risks','Assess uncertainties such as theft or vandalism. Assign an owner and agree responses, such as trackers or insurance where appropriate.']
    ],[['execution','Plans guide the delivery teams'],['monitoring','Actual progress is compared with plans']]],
    ['execution','Execution','Installation and app teams deliver agreed products and raise concerns to Priya. An app pilot can provide evidence for later decisions.',[],[['monitoring','Teams report progress to Priya'],['quality','Delivered products need agreed checks']]],
    ['monitoring','Monitoring and exceptions','Team Managers send Checkpoint Reports. Priya sends Highlight Reports to the Board and escalates forecast breaches.',[
      ['exception','Forecast exception','The case gives a two-week stage tolerance and a forecast three-week delay. Priya raises an Exception Report before the limit is exceeded.']
    ],[['board','The Board decides when delegated tolerances are forecast to be exceeded'],['planning','A decision can change plans or controls']]],
    ['quality','Testing and acceptance','Agree bike safety checks and app performance criteria under stated conditions. Ten user testers alone do not establish acceptance.',[
      ['checks','Product descriptions','Describe measurable requirements, such as dock charging performance and app connectivity, before work begins.']
    ],[['scope','Tests trace back to agreed requirements'],['delivery','Test evidence supports the handover decision']]],
    ['delivery','Delivery and handover','Confirm acceptance and arrange operational ownership for the bikes, docking stations and app before handing the service over.',[],[['closure','Handover evidence informs closure'],['benefits','Using the service produces measurable outcomes']]],
    ['closure','Closure and benefits','Confirm what was delivered, document lessons and agree follow-up actions for ongoing benefits checks.',[],[['benefits','Review whether the hire service achieves its targets'],['case','Compare outcomes with the original justification']]]
  ];
  const illustrations = {
    idea: [1, 'The council and delivery team consider whether the benefits justify the costs.'],
    people: [12, 'Priya assigns installation to Tom and app delivery to Aisha.'],
    initiation: [26, 'The team agrees the project foundations before delivery.'],
    method: [5, 'The team considers how to manage and deliver the work.'],
    scope: [14, 'The team identifies what ParkRide must deliver before planning the work.'],
    change: [20, 'The team considers a request for an extra docking station.'],
    planning: [23, 'The team reviews the schedule and dependencies.'],
    execution: [29, 'The delivery team coordinates its agreed work.'],
    monitoring: [22, 'Priya escalates a forecast three-week delay against a two-week tolerance.'],
    quality: [15, 'Tom checks the equipment against the agreed quality requirements.'],
    delivery: [31, 'The team prepares to hand over the service.'],
    closure: [32, 'The project team reviews its results with the council Executive.']
  };
  const section = document.getElementById('parkRideMap');
  const tree = document.getElementById('parkRideNodes');
  const heading = document.getElementById('parkRideTitle');
  const index = new Map();
  function element(tag, text) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    return item;
  }
  function scopePractice() {
    const practice = element('div');
    practice.className = 'scope-practice';
    const example = element('ul');
    example.append(
      element('li', 'In scope: 50 e-bikes, five docking stations and an app.'),
      element('li', 'Change request: a sixth station. Assess its impact and obtain approval before adding it.')
    );
    practice.append(element('h3', 'ParkRide scope at a glance'), example);
    practice.append(element('h3', 'Flashcards'));
    const cards = [
      ['What does project scope define?', 'The agreed deliverables and the work required to produce them.'],
      ['What are ParkRide’s three agreed products?', '50 e-bikes, five docking stations and an app.'],
      ['Why review a sixth-station request?', 'It changes the agreed boundary and could affect costs, time, quality, benefits and risk.']
    ];
    cards.forEach(([prompt, answer]) => {
      const card = element('details');
      card.append(element('summary', prompt), element('p', answer));
      practice.append(card);
    });

    practice.append(element('h3', 'Practice questions'));
    const questions = [
      ['Which station count belongs to the agreed scope?', ['Five stations', 'Six stations'], 0, 'The case specifies five docking stations.'],
      ['What should the team do first when asked for a sixth station?', ['Install it and update the plan afterwards', 'Assess the impact and send the request for a decision'], 1, 'Review the effects on scope, cost, time, quality, benefits and risk before seeking approval.']
    ];
    questions.forEach(([prompt, choices, correct, explanation]) => {
      const group = element('fieldset');
      const feedback = element('p');
      feedback.setAttribute('role', 'status');
      group.append(element('legend', prompt));
      choices.forEach((choice, position) => {
        const button = element('button', choice);
        button.type = 'button';
        button.addEventListener('click', () => {
          feedback.textContent = (position === correct ? 'Correct. ' : 'Try again. ') + explanation;
        });
        group.append(button);
      });
      group.append(feedback);
      practice.append(group);
    });

    const next = element('a', 'Next topic: Planning');
    next.href = '#parkRide-planning';
    practice.append(next);
    return practice;
  }
  function branch([id, title, body, children = [], related = []], parent) {
    const detail = element('details');
    detail.id = 'parkRide-' + id;
    const label = element('summary', title);
    detail.append(label, element('p', body));
    const illustration = illustrations[id];
    if (illustration) {
      const [scene, description] = illustration;
      const figure = element('figure');
      figure.className = 'parkride-illustration';
      const photo = element('div');
      photo.className = 'parkride-scene-photo';
      photo.dataset.parkrideScene = scene;
      photo.setAttribute('aria-hidden', 'true');
      figure.append(photo, element('figcaption', description));
      detail.append(figure);
    }
    index.set(id, {detail,label,parent,title});
    if (children.length) {
      const sub = element('div');
      sub.className = 'parkride-branches';
      children.forEach(child => sub.append(branch(child,id)));
      detail.append(sub);
    }
    if (related.length) {
      const nav = element('ul');
      nav.className = 'parkride-links';
      related.forEach(([target,relationship]) => {
        const item = element('li');
        const link = element('a',relationship);
        link.href = '#parkRide-' + target;
        item.append(link);
        nav.append(item);
      });
      detail.append(nav);
    }
    if (id === 'scope') detail.append(scopePractice());
    return detail;
  }
  topics.forEach(topic => tree.append(branch(topic)));
  index.forEach(({detail}) => {
    detail.addEventListener('toggle', () => {
      const visible = [...tree.children].filter(node => node.open);
      document.getElementById('parkRideStatus').textContent = visible.length ? visible.length + ' topics open' : '';
    });
  });
  function open(id, focus = true) {
    show('parkRideMap');
    const target = index.get(id);
    if (!target) {
      if (focus) heading.focus();
      return;
    }
    for (let entry = target; entry; entry = index.get(entry.parent)) entry.detail.open = true;
    if (focus) target.label.focus({preventScroll:true});
    target.detail.scrollIntoView({block:'start'});
  }
  function sync() {
    const hash = location.hash;
    if (hash === '#parkRideMap') open('',false);
    if (hash.startsWith('#parkRide-')) open(hash.slice(10));
  }
  section.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#parkRide-"]');
    if (!link) return;
    event.preventDefault();
    history.replaceState(null,'',link.hash);
    sync();
  });
  document.getElementById('parkRideReset').addEventListener('click', () => {
    index.forEach(({detail}) => detail.open = false);
    history.replaceState(null,'','#parkRideMap');
    heading.focus();
  });
  document.addEventListener('itlab:public-search-index',event=>{
    function indexTopic([id,title,body,children = []]) {
      event.detail(title,body,'parkRide-'+id,'ParkRide case study',1);
      children.forEach(indexTopic);
    }
    topics.forEach(indexTopic);
  });
  window.addEventListener('hashchange',sync);
  sync();
})();
