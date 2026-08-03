export type CharacterKind = 'core' | 'family' | 'peer' | 'academic'
export type RelationKind = 'love' | 'family' | 'friendship' | 'academic' | 'rivalry'

export type Character = {
  id: string
  name: string
  role: string
  kind: CharacterKind
  position: { x: number; y: number }
  description: string
  ties: string[]
}

export type CharacterRelation = {
  from: string
  to: string
  kind: RelationKind
  label: string
}

export const relationLabels: Record<RelationKind, string> = {
  love: '陪伴与爱情',
  family: '亲情与守护',
  friendship: '友谊与竞争',
  academic: '科研与传承',
  rivalry: '较劲与理解'
}

export const characters: Character[] = [
  {
    id: 'lin', name: '林知夏', role: '故事中心', kind: 'core', position: { x: 48, y: 53 },
    description: '拥有惊人天赋与好奇心的主角。她的求学、科研和人生选择，把不同阶段的人们连接在一起。',
    ties: ['江逾白：从同桌、挚友到人生伴侣', '林泽秋：彼此牵挂的兄妹', '学术共同体：从受教者成长为研究者与导师']
  },
  {
    id: 'jiang', name: '江逾白', role: '同行者', kind: 'core', position: { x: 68, y: 51 },
    description: '林知夏最重要的朋友与伴侣。他们在长期的相处中互相激发，也在各自的轨道上始终同行。',
    ties: ['林知夏：理解彼此理想与选择的伴侣', '江家：家族期待与事业背景', '段启言：少年时期的同学与朋友']
  },
  {
    id: 'lin-zeqiu', name: '林泽秋', role: '哥哥', kind: 'family', position: { x: 30, y: 28 },
    description: '林知夏的哥哥。外表嘴硬，却在成长路上始终以自己的方式保护妹妹。',
    ties: ['林知夏：兄妹、照顾与互相理解', '林家：共同的成长环境']
  },
  {
    id: 'lin-family', name: '林家', role: '成长原点', kind: 'family', position: { x: 15, y: 50 },
    description: '父母与家庭生活构成林知夏性格和行动力的底色，也映照出她的天赋如何在日常中被守护。',
    ties: ['林知夏、林泽秋：家庭成员', '江家：与江逾白的家庭背景形成对照']
  },
  {
    id: 'jiang-family', name: '江家', role: '家庭与事业', kind: 'family', position: { x: 83, y: 24 },
    description: '江逾白的家庭与长辈，既带来资源与期待，也让他不断确认自己想走的人生道路。',
    ties: ['江逾白：家庭成员', '林知夏：逐渐接纳的家人']
  },
  {
    id: 'jin', name: '金百慧', role: '竞争者与旧友', kind: 'peer', position: { x: 30, y: 77 },
    description: '与林知夏长期在学业与能力上较量。竞争让两人看见彼此的执着，也逐渐生出理解。',
    ties: ['林知夏：学业竞争、后来的理解', '段启言：同学群像的一部分']
  },
  {
    id: 'duan', name: '段启言', role: '同学与朋友', kind: 'peer', position: { x: 62, y: 83 },
    description: '少年时期的重要同学与朋友。他见证并参与了主角们的成长，也让同学关系更有温度。',
    ties: ['林知夏：同学与朋友', '江逾白：同学、较量与玩笑']
  },
  {
    id: 'luo', name: '洛樱', role: '学姐与挚友', kind: 'peer', position: { x: 14, y: 80 },
    description: '大学阶段的重要女性朋友与支持者。她与林知夏的关系连接了成长、情感与更广阔的生活。',
    ties: ['林知夏：前辈、朋友与支持者', '科研共同体：重要同行者']
  },
  {
    id: 'tan', name: '谭千澈', role: '科研同行', kind: 'academic', position: { x: 85, y: 75 },
    description: '与林知夏长期互相认可的同学与研究同行，在共同项目与教学工作中保持紧密联系。',
    ties: ['林知夏：同行、合作与认可', '韦若星：同属学术共同体']
  },
  {
    id: 'gu', name: '谷立凯', role: '导师', kind: 'academic', position: { x: 46, y: 17 },
    description: '林知夏学术成长阶段的重要导师与引路人，代表她进入科研世界时获得的支持。',
    ties: ['林知夏：导师与学生', '研究组：知识传承与训练']
  },
  {
    id: 'wei', name: '韦若星', role: '前辈与合作者', kind: 'academic', position: { x: 66, y: 17 },
    description: '连接校园与研究阶段的学术前辈。她与林知夏、谭千澈共同构成了持续延展的研究网络。',
    ties: ['林知夏：前辈与合作伙伴', '谭千澈：科研同行']
  },
  {
    id: 'xu', name: '徐凌波', role: '学生与后辈', kind: 'academic', position: { x: 49, y: 92 },
    description: '林知夏后来指导的学生，映照出她从被引导者转变为导师的成长。',
    ties: ['林知夏：导师与学生', '谭千澈：学术共同体']
  }
]

export const characterRelations: CharacterRelation[] = [
  { from: 'lin', to: 'jiang', kind: 'love', label: '同桌到伴侣' },
  { from: 'lin', to: 'lin-zeqiu', kind: 'family', label: '兄妹' },
  { from: 'lin', to: 'lin-family', kind: 'family', label: '家庭' },
  { from: 'jiang', to: 'jiang-family', kind: 'family', label: '家庭' },
  { from: 'lin', to: 'jin', kind: 'rivalry', label: '竞争与理解' },
  { from: 'lin', to: 'duan', kind: 'friendship', label: '同学与朋友' },
  { from: 'jiang', to: 'duan', kind: 'friendship', label: '同学与朋友' },
  { from: 'lin', to: 'luo', kind: 'friendship', label: '学姐与挚友' },
  { from: 'lin', to: 'tan', kind: 'academic', label: '科研同行' },
  { from: 'lin', to: 'gu', kind: 'academic', label: '导师' },
  { from: 'lin', to: 'wei', kind: 'academic', label: '前辈与合作者' },
  { from: 'lin', to: 'xu', kind: 'academic', label: '导师与学生' },
  { from: 'tan', to: 'wei', kind: 'academic', label: '同行' },
  { from: 'tan', to: 'xu', kind: 'academic', label: '研究共同体' }
]
