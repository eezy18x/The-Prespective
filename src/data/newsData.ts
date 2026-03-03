export interface NewsUpdate {
  id: string;
  timestamp: string;
  title: string;
  content: string;
  imageUrl?: string;
  imageCaption?: string;
  isBreaking?: boolean;
  category?: string;
}

export const newsUpdates: NewsUpdate[] = [
  {
    id: "1",
    timestamp: "8:07 PM EST",
    title: "Satellite images reveal new damage to Iranian nuclear site",
    content: "Satellite photos captured over the past 48 hours reveal damage to the Natanz nuclear facility, one of Iran's most sensitive military installations and its largest uranium enrichment center. A large warehouse and two smaller buildings were impacted. This visual evidence appears to contradict IAEA chief Rafael Grossi's statement that there was \"no indication\" any nuclear installations had been struck.\n\nThe imagery, obtained by commercial satellite operators, shows clear evidence of structural damage to at least three buildings within the Natanz complex. The facility, located in Isfahan province, has been a focal point of international concern about Iran's nuclear program for more than two decades.\n\nIntelligence analysts say the strikes appear to have targeted specific enrichment-related infrastructure rather than the deeply buried centrifuge halls, suggesting a calibrated approach to degrading Iran's nuclear capabilities without triggering a catastrophic release of radioactive material.",
    imageUrl: "https://media.cnn.com/api/v1/images/stellar/prod/c-04-closer-view-of-natanz-facility-with-new-building-damage-iran-02march2026-wv2.jpg?c=16x9&q=h_720,w_1280,c_fill",
    imageCaption: "Natanz Nuclear Facility in Ahmadabad, Iran on March 2, 2026 — Vantor",
    isBreaking: true,
    category: "INTELLIGENCE"
  },
  {
    id: "2",
    timestamp: "7:45 PM EST",
    title: "US Embassy in Saudi Arabia struck by 2 suspected Iranian drones",
    content: "The US Embassy in Saudi Arabia was hit by two suspected Iranian drones. The Saudi defense ministry confirmed the attack, saying it caused \"limited fire and minor material damages.\" There were no initial reports of injuries. Afterward, Iran's IRGC said it had begun efforts to destroy \"American political centers\" in the region.\n\nThe attack represents a significant escalation in Iran's retaliatory campaign, marking the first time a US diplomatic facility has been directly targeted. US Marines stationed at the embassy activated defensive protocols and evacuated non-essential personnel.\n\nThe State Department has ordered the departure of all non-emergency staff from multiple embassies across the Middle East region.",
    imageUrl: "https://media.cnn.com/api/v1/images/stellar/prod/ap26060365970964.jpg?c=original&q=w_1280,c_fill/f_avif",
    imageCaption: "Dubai International Airport following its closure, Sunday — Altaf Qadri/AP",
    isBreaking: true,
    category: "DIPLOMACY"
  },
  {
    id: "3",
    timestamp: "7:20 PM EST",
    title: "Trump lashes out at Democrats critical of Iran attack",
    content: "President Donald Trump sharply criticized Democratic leaders who condemned his decision to launch military strikes on Iran, accusing them of opposing the operation for political reasons. Trump told CNN that the US is \"knocking the crap\" out of Iran — but that the \"big wave\" is yet to come.\n\nThe president defended the strikes as necessary to prevent Iran from developing nuclear weapons and to protect American interests in the region. He pointed to intelligence assessments suggesting Iran was within months of producing a nuclear device.\n\nDemocratic leaders, including Senate Minority Leader, have questioned whether the administration sought proper congressional authorization for the military action.",
    imageUrl: "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2264408871.jpg?c=original&q=w_1280,c_fill/f_avif",
    imageCaption: "President Donald Trump at the White House on Monday — Win McNamee/Getty Images",
    category: "POLITICS"
  },
  {
    id: "4",
    timestamp: "6:55 PM EST",
    title: "Top Senate Intel Democrat unsure of US end game after classified briefing",
    content: "Sen. Mark Warner said the ultimate objective of the US' military action in Iran remains unclear, saying he's heard \"at least four different goals in the last eight or nine days.\" He listed destroying Iran's nuclear and ballistic missile capabilities, regime change and sinking a fleet of Iranian ships as different aims.\n\nWarner expressed concern about mission creep and the potential for a prolonged military engagement. He called for clearer communication from the White House about strategic objectives and exit criteria.",
    imageUrl: "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2264456601.jpg?c=original&q=w_1280,c_fill/f_avif",
    imageCaption: "Sen. Mark Warner at the Capitol on Monday — Chip Somodevilla/Getty Images",
    category: "POLITICS"
  },
  {
    id: "5",
    timestamp: "6:30 PM EST",
    title: "Israel strikes Hezbollah targets in Beirut",
    content: "The Israeli military says it is striking Hezbollah command centers and weapons storage facilities in the Lebanese capital Beirut. A large plume of smoke could be seen rising from the city. The strike comes a day after Hezbollah launched missiles and drones at a military base in Israel \"in revenge\" for the killing of Iran's Supreme Leader.\n\nThe strikes targeted the Dahiyeh suburb, a densely populated area that serves as Hezbollah's stronghold. Lebanese health officials reported multiple casualties.",
    imageUrl: "https://media.cnn.com/api/v1/images/stellar/prod/c-ap26061850568103.jpg?c=original&q=w_1280,c_fill/f_avif",
    imageCaption: "Smoke rises from Israeli airstrikes in Dahiyeh, Beirut — Bilal Hussein/AP",
    isBreaking: true,
    category: "MILITARY"
  },
  {
    id: "6",
    timestamp: "6:10 PM EST",
    title: "Concern grows for Americans detained in Iran",
    content: "The US and Israeli military operations have \"upped the sense of concern exponentially\" for US citizens detained in Iran. A former top FBI official said retaliation is \"one of the primary concerns.\" There are at least six US citizens detained in Iran, including Iranian American journalist Reza Valizadeh.\n\nFamilies of the detained Americans have called on the administration to prioritize their safety amid the military operations.",
    imageUrl: "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2264412237.jpg?c=original&q=w_1280,c_fill/f_avif",
    imageCaption: "A plume of smoke rises in Tehran, Iran — Majid Saeedi/Getty Images",
    category: "HUMAN INTEREST"
  },
  {
    id: "7",
    timestamp: "5:45 PM EST",
    title: "Johnson: US strikes were \"defensive\" after Israel planned to hit Iran",
    content: "Speaker Mike Johnson stressed the US operation would be \"limited in scope\" and \"limited in objective.\" Johnson said the joint strikes did not amount to an official declaration of war, describing them as \"defensive in nature and in design.\"\n\nJohnson indicated that congressional leadership from both parties had been briefed on the operation before it began.",
    imageUrl: "https://media.cnn.com/api/v1/images/stellar/prod/c-2026-03-02t223833z-1101705974-rc2mwjak3tw8-rtrmadp-3-iran-crisis-usa.jpg?c=original&q=w_1280,c_fill/f_avif",
    imageCaption: "Speaker Mike Johnson at the Capitol on Monday — Kylie Cooper/Reuters",
    category: "POLITICS"
  },
  {
    id: "8",
    timestamp: "5:20 PM EST",
    title: "US prepares for 'major uptick' in attacks over next 24 hours",
    content: "A senior official told CNN that the US is preparing for a \"major uptick\" in attacks in Iran over the next 24 hours. Secretary of State Rubio said \"the hardest hits are yet to come\" while noting the administration believes objectives can be achieved without ground forces. Meanwhile, incoming missiles detected by Israel and UAE launched from Iran.\n\nThe Pentagon has deployed additional naval assets to the Persian Gulf region in preparation for the intensified operations.",
    isBreaking: true,
    category: "MILITARY"
  },
  {
    id: "9",
    timestamp: "5:00 PM EST",
    title: "Six US service members killed in Iranian attack on Kuwait base",
    content: "US Central Command announced the death toll from the Iranian attack on US troops in Kuwait on Sunday has risen to six. Separately, two Kuwaiti servicemembers have also been killed in the conflict.\n\nThe attack involved ballistic missiles targeting Camp Arifjan, one of the largest US military installations in the Middle East. The Pentagon has ordered an investigation into the base's air defense preparedness.",
    category: "MILITARY"
  },
  {
    id: "10",
    timestamp: "4:40 PM EST",
    title: "Travel disruptions hinder departures from Middle East",
    content: "The US State Department urged citizens to \"DEPART NOW\" from countries throughout the Middle East. However, skies over the UAE, Qatar, Kuwait, Israel, Bahrain and Iraq remain nearly empty. Thousands of international flights have been canceled. The UAE said it will cover food and accommodation for stranded travelers.",
    category: "TRAVEL"
  },
  {
    id: "11",
    timestamp: "4:15 PM EST",
    title: "Iran warns vessels in Strait of Hormuz will be targeted",
    content: "An adviser to the commander of the IRGC warned that vessels passing through the Strait of Hormuz would be targeted. More than 100 civilian barges in the port of Jask were set on fire as a result of US-Israeli strikes. The Trump administration has no plans to tap its strategic petroleum reserve despite surging oil prices.\n\nThe threat has sent shockwaves through global energy markets, with oil prices surging to multi-year highs.",
    isBreaking: true,
    category: "ECONOMY"
  }
];

export const keyBullets = [
  { label: "US warning", text: "State Department urged US citizens to depart immediately from countries throughout the Middle East." },
  { label: "Embassy struck", text: "US Embassy in Riyadh hit by two suspected Iranian drones. No injuries reported." },
  { label: "Beirut hit", text: "Israel striking Hezbollah command centers in Lebanese capital after retaliatory attacks." },
  { label: "Trump on Iran", text: "President says the \"big wave\" is yet to come. Six US service members killed in Kuwait." },
  { label: "Strait of Hormuz", text: "Iran warns vessels will be targeted. Over 100 barges set ablaze in port of Jask." },
];
