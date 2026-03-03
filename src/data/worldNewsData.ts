export interface WorldNewsArticle {
  id: string;
  title: string;
  summary: string;
  imageUrl?: string;
  category: string;
  timeAgo: string;
  sourceUrl: string;
  fullContent: string;
}

export const worldNewsArticles: WorldNewsArticle[] = [
  {
    id: "w1",
    title: "Tehran makes new threat to Gulf shipping as US says 'hardest hits' on Iran 'yet to come'",
    summary: "An Iranian official warns the country will \"set fire to anyone who tries to pass through\" the Strait of Hormuz — a crucial transit route for oil and gas.",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/480/cpsprodpb/ae00/live/e6bef7b0-166c-11f1-801d-ed3cff6bf876.jpg.webp",
    category: "Middle East",
    timeAgo: "Live",
    sourceUrl: "https://www.bbc.com/news/live/cy0dp1l57nxt",
    fullContent: "Iran has escalated its threats against international shipping in the Strait of Hormuz, a critical waterway through which roughly 20% of the world's oil passes daily. An Iranian Revolutionary Guard official warned that the country would \"set fire to anyone who tries to pass through\" the strait, raising fears of a broader economic crisis.\n\nThe threat came as US Secretary of State Marco Rubio stated that the \"hardest hits are yet to come\" in the ongoing military operations against Iran. The US and Israel have been conducting joint strikes on Iranian military and nuclear infrastructure for three consecutive days.\n\nMore than 100 civilian barges in the port of Jask were set ablaze as a result of US-Israeli strikes. Energy markets have reacted sharply, with oil prices surging to their highest levels in years.\n\nThe Trump administration has indicated it has no plans to tap the US strategic petroleum reserve despite the price increases, while defense officials say operations could continue for four to five weeks."
  },
  {
    id: "w2",
    title: "Israel strikes Lebanon after Hezbollah rocket fire as Iran conflict widens",
    summary: "Lebanese officials say 52 people were killed by Israeli strikes, while there are no reports of casualties in Israel.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/62ac/live/e9c39a10-1649-11f1-9120-a910fc22c6ac.jpg.webp",
    category: "Middle East",
    timeAgo: "7 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/c5y4v8g13wxo",
    fullContent: "Israel launched a series of devastating airstrikes on Beirut and southern Lebanon following Hezbollah's retaliatory rocket fire into northern Israel. The strikes targeted what the Israeli military described as Hezbollah command centers and weapons storage facilities.\n\nLebanese health officials reported that at least 52 people were killed across multiple strike locations, with many more injured. Large plumes of smoke were visible rising from Beirut's southern suburbs, known as Dahiyeh.\n\nHezbollah had earlier launched missiles and drones at a military base in Israel \"in revenge\" for the killing of Iran's Supreme Leader. Israel's Iron Dome intercepted several projectiles, and no Israeli casualties were reported.\n\nThe widening conflict has raised fears of a full regional war, with multiple fronts now active across the Middle East."
  },
  {
    id: "w3",
    title: "At least 169 people killed in South Sudan 'surprise' attack",
    summary: "Peacekeepers are sheltering about 1,000 civilians near their base and providing emergency care.",
    imageUrl: "",
    category: "Africa",
    timeAgo: "10 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/c0mgkvy4wr8o",
    fullContent: "At least 169 people have been killed in a devastating surprise attack in South Sudan, according to UN peacekeepers and local officials. The attack targeted a civilian area, with armed groups storming villages in the early hours of the morning.\n\nUN peacekeepers from the UNMISS mission have taken shelter of approximately 1,000 civilians near their base and are providing emergency medical care. The organization has called for an immediate cessation of hostilities.\n\nThe violence represents one of the deadliest single incidents in the country's ongoing internal conflicts. International organizations have condemned the attack and called for accountability."
  },
  {
    id: "w4",
    title: "'They hit so hard the house was shaking': Iranians describe impact of US-Israel attacks",
    summary: "People in Iran tell the BBC they hear explosions day and night, as the US and Israel continue striking the country for a third day.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/a418/live/98c972a0-1636-11f1-9120-a910fc22c6ac.jpg.webp",
    category: "Middle East",
    timeAgo: "12 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/cx2jyv3jp01o",
    fullContent: "Residents across Iran have described terrifying scenes as US and Israeli military strikes continue for a third consecutive day. People in Tehran, Isfahan, and other major cities report hearing explosions at all hours.\n\n\"They hit so hard the house was shaking,\" said one Tehran resident who spoke to the BBC by phone. \"My children are terrified. We don't know where is safe anymore.\"\n\nThe strikes have targeted military installations, nuclear facilities, and air defense systems across the country. Satellite imagery has revealed significant damage to the Natanz nuclear facility.\n\nIranian state media has downplayed the damage, but residents paint a different picture of widespread destruction and growing fear among the civilian population."
  },
  {
    id: "w5",
    title: "France to boost nuclear arsenal and extend deterrence to European allies",
    summary: "Emmanuel Macron said eight countries could enjoy protection from France's nuclear umbrella — but that Paris would retain sole decision-making power.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/fb2e/live/e103afb0-1661-11f1-b1a8-d97a7a8b24a4.jpg.webp",
    category: "Europe",
    timeAgo: "7 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/cj4zlnezrl7o",
    fullContent: "French President Emmanuel Macron has announced plans to expand France's nuclear deterrence umbrella to cover eight European allies, in a major shift in the country's defense posture.\n\nThe announcement comes amid growing concerns about European security following the escalation of the US-Iran conflict and questions about the reliability of American security guarantees.\n\nMacron emphasized that while partner nations would benefit from France's nuclear protection, Paris would retain sole decision-making authority over any use of nuclear weapons. The move represents a significant step toward European strategic autonomy."
  },
  {
    id: "w6",
    title: "India and Canada reset ties with 'landmark' nuclear energy deal",
    summary: "A host of deals, including one to supply India with uranium, is unveiled as Mark Carney meets Narendra Modi in Delhi.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/b355/live/9a5a8070-1616-11f1-9697-634d5add2261.jpg.webp",
    category: "World",
    timeAgo: "5 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/cx24gl7jrgno",
    fullContent: "India and Canada have signed a landmark nuclear energy cooperation deal during Canadian Prime Minister Mark Carney's visit to New Delhi, signaling a dramatic reset in bilateral relations.\n\nThe agreement includes provisions for Canada to supply uranium to India's nuclear power plants, as well as broader cooperation in clean energy technology. Additional deals in trade, technology, and education were also announced.\n\nThe diplomatic breakthrough comes after years of tension between the two nations over various political issues. Both leaders described the agreements as a \"new chapter\" in India-Canada relations."
  },
  {
    id: "w7",
    title: "Oil and gas prices jump as conflict escalates",
    summary: "Experts have warned that a prolonged conflict could push global energy prices even higher.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/69a8/live/225b4c50-1641-11f1-9120-a910fc22c6ac.jpg.webp",
    category: "Business",
    timeAgo: "8 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/c75evve6l63o",
    fullContent: "Global oil and gas prices have surged sharply as the military conflict between the US-Israel coalition and Iran continues to escalate, particularly with threats to shipping through the Strait of Hormuz.\n\nBrent crude has climbed past $120 per barrel, while natural gas futures have also risen significantly. Experts warn that a prolonged conflict could push prices even higher, potentially triggering a global economic slowdown.\n\nThe Strait of Hormuz handles approximately 20% of the world's daily oil supply. Iran's threats to target vessels in the strait have sent shockwaves through energy markets and raised concerns about supply disruptions."
  },
  {
    id: "w8",
    title: "'Everything has changed': Missile attacks shatter Dubai's safe haven image",
    summary: "Dubai's reputation as a prosperous destination for expats and influencers has changed for some following Iranian strikes.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/d1f0/live/24c861a0-1676-11f1-86a9-7fad92622b3b.jpg.webp",
    category: "Middle East",
    timeAgo: "4 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/c875rjd990go",
    fullContent: "Dubai's carefully cultivated image as a safe, prosperous haven for international business and luxury tourism has been shattered by recent Iranian missile and drone attacks in the region.\n\nExpats and residents describe a dramatically changed atmosphere in the UAE's most glamorous city. Dubai International Airport has been closed following strikes in the region, stranding thousands of travelers.\n\nThe UAE said it will cover food and accommodation for stranded travelers, but many foreign residents are considering leaving permanently. \"Everything has changed,\" said one British expat. \"This was supposed to be the safest place in the region.\""
  },
  {
    id: "w9",
    title: "Iran's regime is still intact — the coming days will show if it can hold out",
    summary: "Iran's surviving leaders are in crisis mode, battling to project security as US and Israel strikes continue.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/c115/live/555f5c70-1625-11f1-b048-c9424b2cf5fd.jpg.webp",
    category: "Analysis",
    timeAgo: "6 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/cx2lgvg5rl1o",
    fullContent: "Despite three days of intensive US and Israeli military strikes, Iran's political and military leadership remains operational, though under enormous pressure.\n\nIran's surviving leaders are in crisis mode, working from undisclosed locations to coordinate the country's response. The Revolutionary Guard Corps continues to function, launching retaliatory strikes against US bases in the region and threatening shipping in the Strait of Hormuz.\n\nHowever, analysts say the true test of the regime's resilience will come in the coming days. The destruction of key military infrastructure and the death of senior leaders has created a power vacuum that could be exploited by internal and external forces."
  },
  {
    id: "w10",
    title: "A rap star might just beat a former PM — what this says about Nepal's Gen Z election",
    summary: "Many hope the vote could bring change after protests last year, and shatter decades of political paralysis.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/0e21/live/c38782f0-15e8-11f1-a645-c915a9476d84.jpg.webp",
    category: "Asia",
    timeAgo: "14 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/c8r137lkj5zo",
    fullContent: "Nepal's upcoming election has captured international attention as a popular rap star and youth activist appears to be mounting a serious challenge against a former prime minister.\n\nThe candidate has energized Nepal's Gen Z voters, who turned out in massive numbers during last year's anti-government protests. Young Nepalis are frustrated with decades of political paralysis and corruption.\n\nPollsters say the race is too close to call, and the outcome could signal a generational shift in Nepali politics."
  },
  {
    id: "w11",
    title: "Lost Rembrandt painting rediscovered after 65 years",
    summary: "The painting, created by the Dutch master in 1633, had disappeared after being sold in 1961.",
    imageUrl: "",
    category: "Culture",
    timeAgo: "9 hrs ago",
    sourceUrl: "https://www.bbc.com/news/articles/c1kgln0yg3po",
    fullContent: "A lost masterpiece by Dutch painter Rembrandt van Rijn has been rediscovered after vanishing for 65 years. The painting, created in 1633, was last sold at auction in 1961 before disappearing from public view.\n\nArt historians confirmed the painting's authenticity through extensive analysis of the brushwork, canvas, and pigments. The work depicts a biblical scene and is considered an important example of Rembrandt's early career.\n\nThe painting's current owner has agreed to loan it to a major European museum for public display."
  },
  {
    id: "w12",
    title: "Could Kim's teen daughter become North Korea's next leader?",
    summary: "Kim Ju Ae is becoming more visible alongside her father, but much about her remains a mystery.",
    imageUrl: "https://ichef.bbci.co.uk/news/480/cpsprodpb/5c8d/live/5a92b220-13f3-11f1-801d-ed3cff6bf876.jpg.webp",
    category: "Asia",
    timeAgo: "1 day ago",
    sourceUrl: "https://www.bbc.com/news/articles/cgjzdlx983po",
    fullContent: "North Korea's Kim Ju Ae, the teenage daughter of Supreme Leader Kim Jong Un, has been appearing with increasing frequency at state events, fueling speculation about her potential role in the country's succession.\n\nThe young woman has been seen at military parades, missile launches, and diplomatic events, always positioned prominently alongside her father. State media has begun referring to her with honorific titles previously reserved for members of the ruling Kim dynasty.\n\nHowever, much about Kim Ju Ae remains unknown, including her exact age and whether she has any siblings who might also be considered for succession."
  }
];
