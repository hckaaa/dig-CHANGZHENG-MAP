import type { CityChapter, RouteSegment } from '../types';

const PENDING_SOURCE = {
  title: '资料来源待补充',
  organization: '资料来源待补充，请以上线前审核结果为准。',
  pendingReview: true,
};

const wikiSource = (title: string, url: string) => ({
  title,
  organization: '维基百科 / 维基共享资源（公开资料，图片与介绍仍需专业审核确认准确性）',
  url,
  pendingReview: true,
});

export const cities: CityChapter[] = [
  {
    id: 'qingdao',
    order: 1,
    name: '青岛',
    province: '山东省',
    coordinates: [120.3826, 36.0671],
    chapterTitle: '启航：以青春之名出发',
    shortTitle: '启航',
    lead: '以青春之名，从这片海岸出发。',
    introduction:
      '青岛是本学习路线的现实起点。作为山东青年学习之旅的出发地，青岛承载着近代以来青年学生爱国运动的历史记忆。需要特别说明：青岛并非中央红军传统长征路线的节点，它在本项目中的角色是"新时代青年学习路线"的序章——象征当代青年从自己所在的城市出发，去回望、去追寻长征精神，而非对历史行军路线的复刻。',
    historicalRole:
      '真实长征史实：青岛不属于中央红军长征沿线城市。新时代学习路线设计：青岛被设定为山东青年现实出发点与红色学习序章。',
    keywords: [
      {
        title: '启航',
        meaning: '启航象征着从青春出发、迈向理想的第一步，是一切远行与坚持的起点。',
        youthMessage: '每一段信念之旅都始于愿意迈出第一步的勇气。',
        action: '写下你此次学习之旅想要抵达的一个目标。',
      },
      {
        title: '爱国',
        meaning: '爱国是近代以来青年学生运动中反复彰显的精神底色，是对国家命运的深切关怀。',
        youthMessage: '爱国不是抽象口号，而是对自己所处时代与土地的责任感。',
        action: '了解一段本地近代青年爱国运动的历史。',
      },
      {
        title: '担当',
        meaning: '担当意味着在民族危难或时代考验面前，青年主动承担起应尽的责任。',
        youthMessage: '担当从身边小事做起，逐渐积累成推动时代前行的力量。',
        action: '在生活或学习中主动承担一项力所能及的责任。',
      },
    ],
    events: [
      {
        id: 'qd-event-1',
        title: '近代青年爱国运动历史背景（内容待审核）',
        dateLabel: '20世纪初（具体年代待核实）',
        location: '青岛',
        summary:
          '青岛在近代中国青年爱国运动历史中具有特殊意义，与近代以来青年学生的爱国热情和民族觉醒密切相关。具体历史细节、时间节点和事件经过需要专业审核后补充。',
        significance: '提醒当代青年铭记历史、珍视和平，将爱国情怀转化为脚踏实地的行动。',
        sources: [PENDING_SOURCE],
      },
    ],
    sites: [
      {
        id: 'qd-site-1',
        name: '中共青岛党史纪念馆',
        type: '纪念馆',
        summary:
          '位于青岛海岸路的德式历史建筑内，是中共青岛地方早期组织活动的相关纪念场所。具体开放信息、展陈内容以官方公布为准。',
        address: '山东省青岛市市北区海岸路（具体门牌待核实）',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/7/79/%E4%B8%AD%E5%85%B1%E9%9D%92%E5%B2%9B%E5%85%9A%E5%8F%B2%E7%BA%AA%E5%BF%B5%E9%A6%86_2018-08-15.jpg',
        sources: [
          wikiSource(
            '中共青岛党史纪念馆（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:中共青岛党史纪念馆_2018-08-15.jpg',
          ),
        ],
      },
      {
        id: 'qd-site-2',
        name: '青岛一战遗址博物馆',
        type: '博物馆 / 历史遗址',
        summary:
          '建于1914年青岛战役相关遗址之上的博物馆，该战役后果直接牵涉青岛主权归属问题，是五四运动"还我青岛"诉求的历史背景之一。',
        address: '山东省青岛市（具体门牌待核实）',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/5/52/%E9%9D%92%E5%B2%9B%E4%B8%80%E6%88%98%E9%81%97%E5%9D%80%E5%8D%9A%E7%89%A9%E9%A6%86_2020-01-01.jpg',
        sources: [
          wikiSource(
            '青岛一战遗址博物馆（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:青岛一战遗址博物馆_2020-01-01.jpg',
          ),
        ],
      },
    ],
    youthStory: {
      title: '青年行动倡议：从身边出发的爱国担当',
      summary:
        '由于无法在当前版本中确认具体可核实的历史人物与青岛的直接关联，本节以"青年行动倡议"替代真实人物故事：倡议当代青年从了解本地近代历史入手，建立对国家与城市的情感联结，并将这种情感转化为学习与生活中的实际行动。',
      isActionProposal: true,
      sources: [PENDING_SOURCE],
    },
    actionProposal: '记录一句最触动你的精神关键词，作为这次学习之旅的起点。',
    themeColors: { primary: '#465A58', accent: '#D6A84B' },
  },
  {
    id: 'jinan',
    order: 2,
    name: '济南',
    province: '山东省',
    coordinates: [117.1201, 36.6512],
    chapterTitle: '求索：在红色记忆中坚定信念',
    shortTitle: '求索',
    lead: '在泉城的红色记忆中，坚定信念、继续求索。',
    introduction:
      '济南是青年学习集结线的终点、精神追寻线的起点。作为山东省会，济南保留着山东早期革命活动的诸多历史印记。同样需要说明：济南并非中央红军长征沿线城市，它在本项目中承担的是"由现实出发地转向精神追寻"的桥梁角色，标志着学习路线从"山东本地红色记忆"正式转向"回望长征历史"。',
    historicalRole:
      '真实长征史实：济南不属于中央红军长征沿线城市。新时代学习路线设计：济南是青年学习集结线的终点，也是长征精神追寻线的起点，象征信念的坚定与传承的开端。',
    keywords: [
      {
        title: '求索',
        meaning: '求索代表着对真理和道路的不断探寻，是革命者与当代青年共有的精神底色。',
        youthMessage: '人生的方向常常在持续探索中逐渐清晰。',
        action: '选定一个你想深入了解的历史主题并开始学习。',
      },
      {
        title: '信念',
        meaning: '信念是支撑人在困难中坚持前行的内在力量。',
        youthMessage: '坚定的信念让人在迷茫时依然保持方向感。',
        action: '写下一件让你坚定信念的经历或人物故事。',
      },
      {
        title: '传承',
        meaning: '传承是将历史记忆和精神财富一代代延续下去的责任。',
        youthMessage: '青年是连接过去与未来的重要一环。',
        action: '与身边一位长辈聊一聊他们了解的历史故事。',
      },
    ],
    events: [
      {
        id: 'jn-event-1',
        title: '山东早期革命活动历史背景（内容待审核）',
        dateLabel: '20世纪早期（具体年代待核实）',
        location: '济南',
        summary:
          '济南作为山东省会，在早期革命活动历史中具有重要地位。具体的历史事件名称、时间和详细经过需要专业人员依据权威资料核实后补充。',
        significance: '启示当代青年珍视信念的力量，理解革命精神在地方历史中的延续。',
        sources: [PENDING_SOURCE],
      },
    ],
    sites: [
      {
        id: 'jn-site-1',
        name: '济南解放阁',
        type: '纪念建筑',
        summary:
          '建于1988年，位于济南古城墙东南角附近，纪念1948年济南战役。需要说明：该场馆对应的是解放战争时期历史，与本章"早期革命活动"的年代背景不同，展示时应注明其真实历史年代。',
        address: '山东省济南市历下区黑虎泉附近（具体门牌待核实）',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Jinan_Liberation_Pavilion.jpg',
        sources: [
          wikiSource(
            '济南解放阁（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:Jinan_Liberation_Pavilion.jpg',
          ),
        ],
      },
      {
        id: 'jn-site-2',
        name: '济南革命烈士陵园',
        type: '陵园 / 纪念塔',
        summary:
          '建于1949年起的英雄山革命烈士陵园，园内设有纪念塔，用于缅怀革命烈士。具体历史年代与本章"早期革命活动"背景不完全对应，正式使用前需专业核实并准确标注年代。',
        address: '山东省济南市英雄山（具体门牌待核实）',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/8/8e/Monument_of_Revolutionary_Martyrs_at_Hero_Mountain_in_Jinan_20110129.jpg',
        sources: [
          wikiSource(
            '济南革命烈士陵园纪念塔（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:Monument_of_Revolutionary_Martyrs_at_Hero_Mountain_in_Jinan_20110129.jpg',
          ),
        ],
      },
    ],
    youthStory: {
      title: '青年行动倡议：让信念在传承中延续',
      summary:
        '由于暂无法确认可核实的具体历史人物与济南的直接关联，本节以"青年行动倡议"呈现：倡议青年通过走访本地纪念场馆、与长辈交流历史记忆等方式，主动承接信念传承的责任。',
      isActionProposal: true,
      sources: [PENDING_SOURCE],
    },
    actionProposal: '查阅一处本地红色纪念场馆，了解其真实历史背景。',
    themeColors: { primary: '#7A1F1B', accent: '#D6A84B' },
  },
  {
    id: 'ruijin',
    order: 3,
    name: '瑞金',
    province: '江西省',
    coordinates: [116.0271, 25.8856],
    chapterTitle: '初心：从共和国摇篮回望出发',
    shortTitle: '初心',
    lead: '从共和国摇篮回望，读懂最初的出发。',
    introduction:
      '瑞金在长征历史叙事中对应"出发"，被称为中央革命根据地的重要城市之一，也常被称为"共和国摇篮"。本学习路线在这里回望长征的起点，感受人民立场与初心使命。需要说明的是：本页面呈现的是学习路线设计中的历史回望视角，具体历史事件、人物与场馆信息为示例性质，正式使用前需专业核实。',
    historicalRole:
      '真实长征史实：瑞金是中央革命根据地的重要城市，与长征出发的历史背景密切相关。新时代学习路线设计：瑞金对应本学习路线"回望初心"的章节，象征人民立场与奋斗精神的起点。',
    keywords: [
      {
        title: '初心',
        meaning: '初心是最初的信念和出发时的初衷，是长征精神中最根本的底色之一。',
        youthMessage: '不忘初心，是青年在成长道路上保持方向感的重要方式。',
        action: '写下你最初选择当下学习或事业道路时的初心。',
      },
      {
        title: '人民',
        meaning: '人民立场体现了革命根据地时期与人民群众紧密联系的历史传统。',
        youthMessage: '青年的成长离不开对社会和人民的关怀与责任。',
        action: '参与一次力所能及的社区或志愿服务活动。',
      },
      {
        title: '奋斗',
        meaning: '奋斗是革命根据地建设时期艰苦创业精神的集中体现。',
        youthMessage: '奋斗精神提醒青年珍惜当下、脚踏实地。',
        action: '为自己设定一个需要持续努力才能达成的小目标。',
      },
    ],
    events: [
      {
        id: 'rj-event-1',
        title: '中央革命根据地历史背景（内容待审核）',
        dateLabel: '20世纪30年代（具体年代待核实）',
        location: '瑞金',
        summary:
          '瑞金作为中央革命根据地的重要城市，在中国革命历史中具有特殊地位，被称为"共和国摇篮"。具体历史事件的详细经过、时间节点需专业人员依据权威资料核实后补充。',
        significance: '启示青年理解人民立场与初心使命在国家发展历程中的根基作用。',
        sources: [PENDING_SOURCE],
      },
    ],
    sites: [
      {
        id: 'rj-site-1',
        name: '瑞金中央革命根据地纪念馆',
        type: '纪念馆',
        summary:
          '位于瑞金的纪念馆，围绕中央革命根据地、红一方面军及中华苏维埃共和国的历史展开陈列。具体展陈内容与开放信息以官方公布为准。',
        address: '江西省瑞金市象湖镇龙珠路（具体门牌待核实）',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/b/b6/%E7%91%9E%E9%87%91%E4%B8%AD%E5%A4%AE%E9%9D%A9%E5%91%BD%E6%A0%B9%E6%8D%AE%E5%9C%B0%E7%BA%AA%E5%BF%B5%E9%A6%86_%2812733634133%29.jpg',
        sources: [
          wikiSource(
            '瑞金中央革命根据地纪念馆（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:瑞金中央革命根据地纪念馆_(12733634133).jpg',
          ),
        ],
      },
      {
        id: 'rj-site-2',
        name: '叶坪革命旧址群',
        type: '革命旧址',
        summary:
          '位于瑞金叶坪镇的旧址群，为全国重点文物保护单位，与中华苏维埃共和国临时中央政府早期驻地相关的历史建筑群。',
        address: '江西省瑞金市叶坪镇叶坪村（具体门牌待核实）',
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Ruijin_Yeping_2018.10.06_11-24-21.jpg',
        sources: [
          wikiSource(
            '叶坪革命旧址群（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:Ruijin_Yeping_2018.10.06_11-24-21.jpg',
          ),
        ],
      },
    ],
    youthStory: {
      title: '青年行动倡议：以人民为中心的青春担当',
      summary:
        '本节暂未采用具体历史人物叙述，以"青年行动倡议"呈现：倡议青年学习和理解人民立场的历史内涵，并将其转化为服务社会的实际行动。',
      isActionProposal: true,
      sources: [PENDING_SOURCE],
    },
    actionProposal: '与同学分享一个你了解的真实长征故事。',
    themeColors: { primary: '#B42318', accent: '#D6A84B' },
  },
  {
    id: 'zunyi',
    order: 4,
    name: '遵义',
    province: '贵州省',
    coordinates: [106.9274, 27.7257],
    chapterTitle: '转折：坚持真理与实事求是',
    shortTitle: '转折',
    lead: '在历史的转折点，坚持真理、实事求是。',
    introduction:
      '遵义在长征历史叙事中对应"转折"，遵义会议是中国革命历史进程中的重要事件之一。本学习路线在此回望坚持真理、独立自主、实事求是的精神内涵。需要说明的是：本页面呈现的历史事件为示例性概述，具体的会议细节、决议内容和历史评价需专业人员依据权威党史资料核实后补充。',
    historicalRole:
      '真实长征史实：遵义是长征历史进程中的重要转折点，遵义会议具有重大历史意义。新时代学习路线设计：遵义对应本学习路线"转折"章节，象征在困境中坚持真理、独立思考的精神。',
    keywords: [
      {
        title: '求真',
        meaning: '求真是在复杂形势下坚持追求客观真相和正确道路的精神。',
        youthMessage: '求真精神提醒青年在信息纷繁的时代保持独立判断。',
        action: '对一个你关心的问题进行一次深入、多方求证的了解。',
      },
      {
        title: '独立自主',
        meaning: '独立自主体现了在关键历史时刻依靠自身实际情况作出正确决策的智慧。',
        youthMessage: '独立自主提醒青年在成长中培养自主思考和决策的能力。',
        action: '为自己近期的一个决定做一次独立而周全的思考。',
      },
      {
        title: '实事求是',
        meaning: '实事求是是从实际出发、尊重客观规律的思想方法。',
        youthMessage: '实事求是提醒青年在学习和生活中脚踏实地、不盲从。',
        action: '在学习中运用一次实事求是的方法解决实际问题。',
      },
    ],
    events: [
      {
        id: 'zy-event-1',
        title: '遵义会议历史背景概述（内容待审核）',
        dateLabel: '1935年（具体日期待核实）',
        location: '遵义',
        summary:
          '遵义会议是中国革命历史进程中具有重要转折意义的会议。本项目仅作历史背景的概述性呈现，具体会议内容、决议细节和历史评价需由专业人员依据权威党史资料核实后补充完整、准确的表述。',
        significance: '启示青年在关键时刻坚持真理、勇于独立思考并及时纠正错误的重要性。',
        sources: [PENDING_SOURCE],
      },
    ],
    sites: [
      {
        id: 'zy-site-1',
        name: '遵义会议会址',
        type: '革命旧址',
        summary:
          '遵义会议召开地旧址，为第一批全国重点文物保护单位。具体历史细节与展陈内容需专业人员依据权威党史资料核实。',
        address: '贵州省遵义市红花岗区子尹路（具体门牌待核实）',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/%E9%81%B5%E4%B9%89%E4%BC%9A%E8%AE%AE%E4%BC%9A%E5%9D%80.jpg',
        sources: [
          wikiSource(
            '遵义会议会址（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:遵义会议会址.jpg',
          ),
        ],
      },
      {
        id: 'zy-site-2',
        name: '遵义会议纪念馆',
        type: '纪念馆',
        summary:
          '围绕遵义会议会址建立的纪念馆区，包含展览陈列与相关历史街区。具体展陈信息与开放时间以官方公布为准。',
        address: '贵州省遵义市红花岗区（具体门牌待核实）',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/1/17/Site_of_Zunyi_Conference_%2820180220101816%29.jpg',
        sources: [
          wikiSource(
            '遵义会议纪念馆区（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:Site_of_Zunyi_Conference_(20180220101816).jpg',
          ),
        ],
      },
    ],
    youthStory: {
      title: '青年行动倡议：在独立思考中坚持真理',
      summary:
        '本节以"青年行动倡议"呈现：倡议青年学习遵义会议所体现的实事求是精神，在学习和生活中培养独立思考、勇于纠错的能力。',
      isActionProposal: true,
      sources: [PENDING_SOURCE],
    },
    actionProposal: '写下一个你可以立即执行的、体现"实事求是"精神的青年行动。',
    themeColors: { primary: '#B42318', accent: '#465A58' },
  },
  {
    id: 'huining',
    order: 5,
    name: '会宁',
    province: '甘肃省',
    coordinates: [105.0533, 35.6929],
    chapterTitle: '会师：团结奋斗走向新的胜利',
    shortTitle: '会师',
    lead: '会师的时刻，团结奋斗，走向新的胜利。',
    introduction:
      '会宁在长征历史叙事中对应"会师"，是红军长征胜利会师的重要历史节点之一。本学习路线在此收束五城之旅，回望团结奋斗、走向胜利的精神内涵，并展望青年在新时代的继续前行。需要说明的是：具体会师历史细节、时间节点和相关史实需专业人员依据权威资料核实后补充。',
    historicalRole:
      '真实长征史实：会宁是红军长征胜利会师的重要历史地点之一。新时代学习路线设计：会宁作为本学习路线的终章，象征团结奋斗、走向新胜利的精神，也象征学习之旅从"回望历史"转向"面向未来"。',
    keywords: [
      {
        title: '团结',
        meaning: '团结是多方力量汇聚、共同奋斗取得胜利的重要基础。',
        youthMessage: '团结提醒青年在集体中发挥协作的力量。',
        action: '在小组或集体活动中主动促成一次团结协作。',
      },
      {
        title: '胜利',
        meaning: '胜利是长期奋斗和团结协作之后取得的历史性成果。',
        youthMessage: '胜利的取得离不开过程中的坚持与积累。',
        action: '回顾一次自己通过坚持而取得的小胜利。',
      },
      {
        title: '前行',
        meaning: '前行代表着胜利之后继续奋斗、迈向新征程的精神状态。',
        youthMessage: '前行提醒青年在阶段性成果之后不停止脚步。',
        action: '为自己设定完成本学习路线之后的下一个行动计划。',
      },
    ],
    events: [
      {
        id: 'hn-event-1',
        title: '红军长征会师历史背景概述（内容待审核）',
        dateLabel: '1936年（具体日期待核实）',
        location: '会宁',
        summary:
          '会宁是红军长征胜利会师的重要历史地点之一。本项目仅作历史背景的概述性呈现，具体会师经过、部队番号和历史细节需由专业人员依据权威资料核实后补充完整、准确的表述。',
        significance: '启示青年理解团结协作对于取得历史性胜利的重要意义。',
        sources: [PENDING_SOURCE],
      },
    ],
    sites: [
      {
        id: 'hn-site-1',
        name: '会师门（会师楼）',
        type: '革命旧址',
        summary:
          '原会宁古城西城门楼，为纪念红军三大主力会师而改名，第四批全国重点文物保护单位（1996年）。',
        address: '甘肃省白银市会宁县会师镇（具体门牌待核实）',
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/86/%E4%BC%9A%E5%B8%88%E9%97%A8.jpg',
        sources: [
          wikiSource(
            '会师门（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:会师门.jpg',
          ),
        ],
      },
      {
        id: 'hn-site-2',
        name: '红军三大主力会师纪念塔',
        type: '纪念塔',
        summary: '为纪念红军三大主力会师而建的纪念塔，与会师门同属一处保护单位。',
        address: '甘肃省白银市会宁县会师镇（具体门牌待核实）',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/%E4%BC%9A%E5%B8%88%E5%A1%94.jpg',
        sources: [
          wikiSource(
            '会师塔（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:会师塔.jpg',
          ),
        ],
      },
      {
        id: 'hn-site-3',
        name: '会师纪念馆',
        type: '纪念馆',
        summary: '会宁红军会师旧址内的陈列馆，展示与会师相关的历史资料。具体展陈内容以官方公布为准。',
        address: '甘肃省白银市会宁县会师镇（具体门牌待核实）',
        image:
          'https://upload.wikimedia.org/wikipedia/commons/9/94/%E4%BC%9A%E5%B8%88%E7%BA%AA%E5%BF%B5%E9%A6%86.jpg',
        sources: [
          wikiSource(
            '会师纪念馆（维基共享资源图片）',
            'https://commons.wikimedia.org/wiki/File:会师纪念馆.jpg',
          ),
        ],
      },
    ],
    youthStory: {
      title: '青年行动倡议：在团结中走向新的胜利',
      summary:
        '本节以"青年行动倡议"呈现：倡议青年在完成本学习路线后，将团结奋斗的精神带入日常学习和生活，持续走好新时代的青春之路。',
      isActionProposal: true,
      sources: [PENDING_SOURCE],
    },
    actionProposal: '完成一次线下或线上主题学习，与身边人分享你的收获。',
    themeColors: { primary: '#B42318', accent: '#D6A84B' },
  },
];

export const getCityById = (id: string) => cities.find((city) => city.id === id);

export const routeSegments: RouteSegment[] = [
  { id: 'seg-qd-jn', from: 'qingdao', to: 'jinan', label: '青年学习集结线', kind: 'gathering' },
  { id: 'seg-jn-rj', from: 'jinan', to: 'ruijin', label: '长征精神追寻线', kind: 'pursuit' },
  { id: 'seg-rj-zy', from: 'ruijin', to: 'zunyi', label: '长征精神追寻线', kind: 'pursuit' },
  { id: 'seg-zy-hn', from: 'zunyi', to: 'huining', label: '长征精神追寻线', kind: 'pursuit' },
];

export const cityOrder = cities.map((c) => c.id);
