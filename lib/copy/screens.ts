export const TITLE = '내가 왕이될 사이다'

export const START = {
  tagline: ['얼굴로 신분 받고', '억울하면 역모 딱 한 번'],
  footer: ['재미로만 보시오', '18세 이상만'],
}

export const GUESTBOOK = {
  link: '방명록 남기기',
  back: '처음으로',
  intro: '이름은 묻지 않소. 누구나 볼 수 있으니 실명이나 연락처는 적지 마시오.',
  placeholder: '한마디 남기고 가시오',
  submit: '글 남기기',
  sending: '적는 중',
  done: '잘 적어 두었소',
  listTitle: '다녀간 이들의 글',
  none: '아직 아무도 안 다녀갔소. 첫 글을 남기시오.',
  unread: '방명록이 안 펼쳐지오. 잠시 뒤 다시 오시오.',
  errors: {
    empty: '빈 종이는 받지 않소',
    long: '200자까지만 적으시오',
    wait: '방금 적었소. 30초 뒤에 다시 적으시오',
    busy: '글이 몰렸소. 잠시 뒤 다시 적으시오',
    failed: '적지 못했소. 잠시 뒤 다시 누르시오',
  },
}

export const OPEN = {
  prompt: '이름을 대시오. 실명 말고 별명으로 대시오.',
  counts: [2, 3, 4, 5, 6],
  defaultCount: 3,
  lines: {
    2: '왕 아니면 남이오',
    3: '셋이면 하나는 꼭 배신하오',
    4: '택시 한 대로 도망갈 수 있소',
    5: '한 명은 가는 중이라 하오',
    6: '신분 매진. 노비가 반드시 나오오',
  } as Record<number, string>,
  footnote: '먼저 연 자가 왕이오. 원래 그렇소.',
}

export const NAME_ERRORS = {
  king: '이름 없는 왕은 없소',
  subject: '이름 없는 백성은 없소',
  long: '이름은 여섯 자까지요',
  taken: '그 이름은 이미 족보에 있소',
}

export const PHOTO = {
  notice: '본인 사진만 올리시오',
  consent:
    '사진은 관상을 보기 위해 구글 AI(Gemini)로 전송됩니다. 무료 서비스라서 구글이 서비스 개선에 쓰거나 사람이 검토할 수 있습니다. 이 게임은 사진을 따로 저장하지 않습니다. 18세 이상이고 본인 사진일 때만 동의해 주세요.',
  consentLabel: '동의합니다',
  exampleNote: '예시 판이라 사진을 보내지 않소. 사진 없이 넘어가도 되오.',
  facesPrompt: '그럼 오늘 표정을 셋만 대시오.',
  /** 생김새가 아니라 누구나 지을 수 있는 표정만 둔다 */
  faces: ['졸린 눈', '하나만 든 눈썹', '한쪽만 올린 입꼬리', '웃음 참는 입', '다 안다는 눈빛', '살짝 기운 고개'],
  faceCount: 3,
  badFace: '한 번에 한 명만 보오',
  badFaceNote: '혼자 나온 사진을 올리거나 표정을 고르시오',
  badFile: '이 사진은 열리지 않소. 다른 사진을 올리시오',
}

export const READING = {
  lines: ['어허... 이 입꼬리는... 과제 마감 전날의 기운이로다', '잠깐, 와이파이의 기운이 약하오', '조상님이 읽씹하셨소'],
  label: '천기 누설 중',
  peak: 73,
  rollback: 41,
  rollbackNote: '...뒤로 갔소. 원래 이러오.',
}

export const CHALLENGE = {
  banner: '* * * 속보 * * *',
  join: '새로 들어가기',
  pickName: '이미 들어왔다면 이름을 고르시오',
  footnote: '번호가 같으면 먼저 올라온 링크가 진짜',
  waiting: '아직 덜 모였소. 용상을 데우며 기다리시오.',
  watching: '자네 차례는 끝났소. 구경이나 하시오.',
  confirm: '정말 마무리하겠소? 아직 고르지 않은 자는 인정한 것으로 보오.',
}

export const CLASH = {
  hits: ['쾅!!', '쿵!!', '우당탕!!'],
  note: '점술가가 두 관상을 다시 보는 중',
  late: '두근... 두근...',
}
