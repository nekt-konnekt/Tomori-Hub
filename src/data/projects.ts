export type ProjectCategory = 'Product' | 'Game' | 'Experiment';
export type ProjectStatus = string;

export interface Project {
  slug: string;
  name: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  url: string | null;
  domain?: string | null;
  image?: string | null;
}

export const INITIAL_PROJECTS: Project[] = [
  { slug:'billbuddy', name:'BillBuddy', description:'Split any bill with anyone. Work out who owes what, track who has paid, and send the breakdown on WhatsApp. No sign-up to try.', category:'Product', status:'Active / Live', url:'https://use-billbuddy.vercel.app', domain:'use-billbuddy.vercel.app' },
  { slug:'introdex', name:'Introdex', description:'A personal digital Rolodex for professionals. Snap a paper business card, organise your contacts, and share your digital identity by QR code or link — no app needed to receive it.', category:'Product', status:'Live / Beta', url:'https://try-introdex.vercel.app', domain:'try-introdex.vercel.app' },
  { slug:'opsloop', name:'OpsLoop', description:'Stop losing tasks in WhatsApp. Turn a chat or email message into a tracked task with one owner and a clear deadline, then follow it through to done.', category:'Product', status:'Live / Pilot', url:'https://use-opsloop.vercel.app', domain:'use-opsloop.vercel.app' },
  { slug:'stoqi', name:'Stoqi', description:'Sales and inventory management for small shops, with automatic stock tracking, multi-business support, and expandable warehouse management.', category:'Product', status:'Live / Beta', url:'https://stoqi-xi.vercel.app', domain:'stoqi-xi.vercel.app' },
  { slug:'iyali', name:'Iyali.work', description:'Conversational family history & lineage builder. Capturing stories, oral traditions, and kinship relationships on an interactive canvas.', category:'Product', status:'Active / Live', url:'https://iyali.work', domain:'iyali.work' },
  { slug:'ibere', name:'Ibere.work', description:'Run employee onboarding through Telegram. Set up workflows, invite hires via chat links, and eliminate HR chasing before Day 1.', category:'Product', status:'Active / Live', url:'https://ibere.work', domain:'ibere.work' },
  { slug:'agba', name:'Agba.work', description:'Executive intelligence for growing businesses. Connects signals across operations, sales, and finance into daily briefs before issues escalate.', category:'Product', status:'Active / Live', url:'https://agba.work', domain:'agba.work' },
  { slug:'pu-captain', name:'PU Captain', description:'Offline-first field intelligence for polling-unit operations. Capture ground truth, voter status and incidents when network infrastructure fails.', category:'Product', status:'Live / Demo', url:'https://pu-captain.vercel.app/', domain:'pu-captain.vercel.app' },
  { slug:'ada', name:'Ada', description:'Ada lets you scribble freely while you work, then structures what is actually there into a professional document when you need it. Write like you think. Document like a pro. She’s doctors’ and lawyers’ best friend.', category:'Product', status:'Active / Live', url:'https://adaworks.vercel.app', domain:'adaworks.vercel.app' },
  { slug:'notify', name:'Notify.i.ng', description:'Announce a passing. Honour a life. In 60 seconds. Digital memorials, funeral arrangement flyers, community tribute books, and condolence support for Nigerian families.', category:'Product', status:'Active / Product', url:'https://notify.i.ng', domain:'notify.i.ng' },
  { slug:'konnekt', name:'Konnekt.ng', description:'Leads and business identity.', category:'Product', status:'Product', url:'https://konnekt.ng', domain:'konnekt.ng' },
  { slug:'stack-wisely', name:'Stack Wisely', description:'A guide for first-time technical and non-technical founders choosing a practical technology stack for their product.', category:'Product', status:'Live', url:'https://stack-wisely.vercel.app', domain:'stack-wisely.vercel.app' },
  { slug:'founders-knowledge', name:'Founders Knowledge', description:'A reusable knowledge library that helps founders work through practical questions about building, launching, pricing, and growing products.', category:'Product', status:'Live', url:'https://founders-knowledge.vercel.app', domain:'founders-knowledge.vercel.app' },
  { slug:'crown-and-coup', name:'Crown & Coup', description:'Restaurant discovery that turns endless browsing into a decision: crown a favourite for each cuisine and share your verdict.', category:'Product', status:'Live', url:'https://crownandcoup.vercel.app', domain:'crownandcoup.vercel.app' },
  { slug:'path', name:'Path', description:'A Bible-learning experience built around scripture, memory verses, and guided discovery to help people understand and remember the Bible.', category:'Product', status:'Live', url:'https://scripturepath.vercel.app', domain:'scripturepath.vercel.app' },
  { slug:'makiva', name:'Makiva.work', description:'Prototype. Currently houses no meaningful product functionality.', category:'Experiment', status:'Prototype', url:'https://makiva.work', domain:'makiva.work' },
  { slug:'oga-at-dtop', name:'OGA@DTOP', description:'What should exist in Nigeria? Anonymous civic suggestion and complaint board. Broadcast rants, ideas, and infrastructure solutions directly to builders.', category:'Product', status:'Live', url:'https://ogaatthe.top', domain:'ogaatthe.top' },
  { slug:'nektbooks', name:'NektBooks', description:'Invoice, receipt, and sales book for African micro-businesses. Track cash liquidity ratio, top-selling flex print banners, and unpaid client invoices.', category:'Product', status:'Live / Active', url:'https://nektbooks.vercel.app', domain:'nektbooks.vercel.app' },
  { slug:'oga-landlord', name:'OgaLandlord', description:'Nigerian property simulator. Manage water pumps and Tiger generators, survive mainland tenant drama, and build a ₦100 Million Lagos property empire.', category:'Game', status:'Active / Live', url:'https://landlords-house.vercel.app/', domain:'landlords-house.vercel.app' },
  { slug:'who-knows-naija', name:'Who Knows Naija?', description:'Fast-paced Nigerian trivia game. 1v1 live duels, 36 states conquest map, and real-time Firestore leaderboards across Afrobeats, Slang, History, and Food.', category:'Game', status:'Active / Live', url:'https://who-knows-naija.vercel.app/', domain:'who-knows-naija.vercel.app' },
  { slug:'danfo-rush', name:'Danfo Rush: Gidi Drift', description:'Lagos arcade bus racer. Pick up fares, dodge kekes and okadas, drift Third Mainland highway, upgrade V8 engine blocks, and claim daily Gidi rewards.', category:'Game', status:'Active / Live', url:'https://danfo-rush.vercel.app', domain:'danfo-rush.vercel.app' },
  { slug:'1985', name:'1985', description:'A Pixelated Paradise of Mini Games.', category:'Game', status:'Active / Live', url:'https://1985-games.netlify.app', domain:'1985-games.netlify.app' },
  { slug:'party-fun', name:'Party Fun', description:'Pick an activity and have fun.', category:'Game', status:'Active / Live', url:'https://chat.qwen.ai/s/deploy/t_be15f145-f3ca-4c47-bb1a-6b23011187a0', domain:'chat.qwen.ai' },
  { slug:'spacia', name:'Spacia', description:'Experiment.', category:'Experiment', status:'Beta / Experiment', url:'https://spacia-beta.vercel.app/', domain:'spacia-beta.vercel.app' },
  { slug:'dieselguard', name:'DieselGuard', description:'Fleet generator health and fuel consumption monitoring. Real-time telemetry on 100KVA & 50KVA baselines to prevent midnight siphoning and unexpected leaks.', category:'Experiment', status:'Experiment', url:'https://dieselguard-4lfqvpdb.manus.space/', domain:'dieselguard-4lfqvpdb.manus.space' },
  { slug:'trustlink', name:'TrustLink', description:'Trust and verification widget for Nigerian social commerce. Phone OTP, Instagram bio-code handshake, and identity checks for online vendors.', category:'Experiment', status:'Prototype / Live Test', url:'https://trustlink-huekhsw8.manus.space/', domain:'trustlink-huekhsw8.manus.space' },
  { slug:'kinetix', name:'Kinetix', description:'Experiment.', category:'Experiment', status:'Experiment', url:null, domain:null },
  { slug:'construct-by-agba', name:'Construct by Agba', description:'Experiment.', category:'Experiment', status:'Experiment', url:null, domain:null },
];
