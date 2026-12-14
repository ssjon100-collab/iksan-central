import type { CmsStore } from '../types/cms.ts';

export const DEFAULT_CMS_STORE: CmsStore = {
  theme: {
    accentColor: '#14532D',
    accentHoverColor: '#166534',
    accentTintColor: '#F0FDF4',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#F8FAF9',
    textColor: '#0F172A',
    fontPreset: 'noto-serif',
    radiusPreset: 'refined',
  },
  content: {
    brandName: '익산 센트럴카운티',
    brandSubtitle: '공공지원민간임대주택',
    phoneNumber: '1688-8768',
    modelHouseAddress: '전북특별자치도 익산시 송학동 908 (학곤로 154-26)',
    siteAddress: '전북특별자치도 익산시 송학동 322-2번지 일원',
    developerName: '라송산업(주)',
    constructorName: '(주)한토건설',
    formspreeEndpoint: 'https://formspree.io/f/meakgror',
    hero: {
      kicker: '전북 익산시 송학동 · 총 866세대 브랜드 대단지',
      headline: '세금 부담 없이 최대 10년,\n내 집처럼 누리는 도심 속 숲세권',
      subheadline:
        'HUG 주택도시보증공사 임대보증금 안심 보장과 KTX 익산역 쾌속 교통망, 모현·송학 더블 생활권을 갖춘 공공지원민간임대 아파트입니다.',
      primaryCtaLabel: '관심고객 등록 · 상담신청',
      secondaryCtaLabel: '세대 평면도 살펴보기',
      heroImageUrl: '/assets/aistudio/_____2026-12-14_112857_ec0085d3.png',
    },
    keyMetrics: [
      {
        id: 'm1',
        label: '단지 규모',
        value: '866세대',
        detail: '지하 2층 ~ 지상 28층 10개동',
      },
      {
        id: 'm2',
        label: '공급 주택형',
        value: '59㎡ · 84㎡',
        detail: '전 세대 선호도 높은 중소형 4-Bay',
      },
      {
        id: 'm3',
        label: '거주 안정성',
        value: '최대 10년',
        detail: 'HUG 보증 100% · 보증금 대출 최대 90%',
      },
      {
        id: 'm4',
        label: '주차 공간',
        value: '1,299대',
        detail: '세대당 약 1.5대의 넉넉한 주차',
      },
    ],
    overview: {
      sectionKicker: '01. 사업개요 및 단지 설계',
      sectionTitle: '익산의 새로운 주거 기준을 세우는 866세대 랜드마크',
      sectionDescription:
        '넓은 동간 거리와 단지 중앙을 가로지르는 대규모 공원형 조경 설계로 사계절 쾌적한 일상을 제공합니다. 일반 분양 아파트 수준의 마감재와 커뮤니티 시설을 합리적인 공공지원민간임대 조건으로 만나보세요.',
      aerialImageUrl: '/assets/aistudio/_____2026-12-14_113222_47b56ea5.png',
      rows: [
        { id: 'r1', label: '사업명', value: '익산 라송 센트럴카운티 공공지원민간임대주택' },
        { id: 'r2', label: '대지위치', value: '전북특별자치도 익산시 송학동 322-2번지 일원 (학곤로 154-26)' },
        { id: 'r3', label: '건축규모', value: '지하 2층 ~ 지상 최고 28층, 총 10개동' },
        { id: 'r4', label: '총 세대수', value: '총 866세대 (전용 59㎡ 221세대 / 84㎡ A·B·C 645세대)' },
        { id: 'r5', label: '주차대수', value: '총 1,299대 (세대당 1.5대 수준)' },
        { id: 'r6', label: '시행 / 시공', value: '라송산업(주) / (주)한토건설' },
        { id: 'r7', label: '금융 지원', value: '보증금 대출 최대 90% 가능 (HUG 보증 연계 · 조건별 상이)' },
        { id: 'r8', label: '분양 및 입주문의', value: '1688-8768 (연중무휴 전문 상담)' },
      ],
    },
    benefits: {
      sectionKicker: '02. 공공지원민간임대 핵심 혜택',
      sectionTitle: '이사 걱정과 세금 부담을 덜어낸 6가지 프리미엄 조건',
      sectionDescription:
        '주택 수에 포함되지 않아 청약 자격을 유지하면서도, 최대 10년간 내 집처럼 안심하고 거주할 수 있는 스마트한 주거 선택입니다.',
      items: [
        {
          id: 'b1',
          number: '01',
          title: 'HUG 임대보증금 100% 보증',
          highlight: '보증금 대출 최대 90%',
          summary:
            '주택도시보증공사(HUG) 임대보증금 보증 가입 의무 단지이며, 보증금 대출 최대 90% 지원으로 초기 입주 자금 부담을 대폭 낮췄습니다.',
        },
        {
          id: 'b2',
          number: '02',
          title: '보유세·취득세 부담 ZERO',
          highlight: '각종 세금 면제',
          summary: '거주 기간 동안 취득세, 재산세, 종합부동산세 등 주택 소유에 따른 세금 부담이 전혀 없습니다.',
        },
        {
          id: 'b3',
          number: '03',
          title: '최대 10년 장기 안심 거주',
          highlight: '2년 단위 연장 계약',
          summary: '2년마다 재계약을 통해 최대 10년까지 이사 걱정 없이 안정적으로 거주하며 자녀 교육과 생활 기반을 다질 수 있습니다.',
        },
        {
          id: 'b4',
          number: '04',
          title: '청약통장 및 주택수 무관',
          highlight: '만 19세 이상 신청',
          summary: '청약통장 유무와 관계없이 만 19세 이상이라면 누구나 신청 가능하며, 거주 중에도 기존 청약 자격을 그대로 유지합니다.',
        },
        {
          id: 'b5',
          number: '05',
          title: '합리적 임대료 상승률 제한',
          highlight: '연 5% 이내 상한',
          summary: '민간임대주택 특별법에 따라 임대료 인상률이 법정 상한선(연 5% 이내)으로 제한되어 예측 가능한 주거비 관리가 가능합니다.',
        },
        {
          id: 'b6',
          number: '06',
          title: '공원형 단지 및 커뮤니티',
          highlight: '지상 차 없는 공원 설계',
          summary: '단지 내 중앙 생태공원과 수변 쉼터, 북카페, 피트니스 등 입주민 전용 커뮤니티로 여유로운 주거 문화를 누립니다.',
        },
      ],
    },
    location: {
      sectionKicker: '03. 입지환경 및 커뮤니티',
      sectionTitle: 'KTX 익산역과 모현·송학 생활권을 잇는 중심 입지',
      sectionDescription:
        '사통팔달 쾌속 교통망은 물론 도보권 학교와 대형 마트, 공원 인프라가 모두 어우러져 출퇴근부터 자녀 통학, 주말 휴식까지 완벽한 생활 동선을 자랑합니다.',
      imageUrl: '/src/assets/images/community_fitness_lounge_1797212376833.jpg',
      points: [
        {
          id: 'l1',
          category: '교통 프리미엄',
          title: 'KTX 익산역 · 23·27번 국도 인접',
          description: 'KTX·SRT 익산역 및 익산공용버스터미널과 가까워 수도권 및 전국 주요 도시 이동이 수월하며, 서해안고속도로 접근성도 뛰어납니다.',
        },
        {
          id: 'l2',
          category: '안심 학세권',
          title: '송학초 · 이리초 · 이리남중 도보 통학',
          description: '단지 인근에 초·중·고등학교와 모현시립도서관이 자리해 자녀들이 안전하고 쾌적한 환경에서 학습할 수 있습니다.',
        },
        {
          id: 'l3',
          category: '생활 인프라',
          title: '모현동 중심상권 및 대형마트 인접',
          description: '모현동 행정복지센터, 이마트, 롯데시네마, 은행 및 병의원 등 검증된 도심 편의시설을 편리하게 이용합니다.',
        },
        {
          id: 'l4',
          category: '자연·커뮤니티',
          title: '모현공원 · 중앙 수변공원 힐링 라이프',
          description: '단지 내 넉넉한 녹지율과 입주민 전용 북라운지, 피트니스센터, 실내골프연습장이 일상의 품격을 높입니다.',
        },
      ],
    },
    unitTypes: [
      {
        id: '84A',
        name: '84㎡ A',
        pyeongLabel: '구 34평형',
        supplyCount: '551세대',
        exclusiveArea: '84.96㎡',
        supplyArea: '111.42㎡',
        structure: '4-Bay 판상형 · 방 3 · 알파룸 · 드레스룸 · 욕실 2',
        description:
          '가장 인기가 높은 551세대 주력 타입으로, 남향 위주 4-Bay 판상형 맞통풍 구조를 적용해 채광과 환기가 극대화되었으며 주방 팬트리와 알파룸으로 넉넉한 수납을 제공합니다.',
        interiorImageUrl: '/src/assets/images/interior_living_84a_1797212374454.jpg',
        floorPlanImageUrl: '/src/assets/images/floorplan_isometric_84a_1797212376083.jpg',
        features: [
          '남향 위주 4-Bay 맞통풍 판상형 설계',
          '광폭 드레스룸 및 다용도 알파룸 제공',
          'ㄷ자형 대면 주방과 넉넉한 팬트리',
          '전면 발코니 확장형 개방감 극대화',
        ],
      },
      {
        id: '84B',
        name: '84㎡ B',
        pyeongLabel: '구 34평형',
        supplyCount: '40세대',
        exclusiveArea: '84.88㎡',
        supplyArea: '112.15㎡',
        structure: '타워형 2면 개방 · 방 3 · 넓은 거실 · 욕실 2',
        description:
          '2면 개방형 파노라마 거실 구조로 탁 트인 공원 조망을 누릴 수 있으며, 세대 내 프라이버시 분리가 뛰어나 2~4인 가족에게 최적화된 세련된 평면입니다.',
        interiorImageUrl: '/src/assets/images/interior_living_84a_1797212374454.jpg',
        floorPlanImageUrl: '/src/assets/images/floorplan_isometric_84a_1797212376083.jpg',
        features: [
          '2면 개방형 거실로 우수한 조망권 확보',
          '자녀방과 부부 침실의 독립적 동선 분리',
          '아일랜드 식탁 연계 모던 다이닝 존',
          '안방 대형 붙박이장 및 파우더룸 구성',
        ],
      },
      {
        id: '84C',
        name: '84㎡ C',
        pyeongLabel: '구 34평형',
        supplyCount: '54세대',
        exclusiveArea: '84.91㎡',
        supplyArea: '111.89㎡',
        structure: '특화 4-Bay · 방 3 · 멀티룸 · 드레스룸 · 욕실 2',
        description:
          '서재나 홈오피스, 취미 공간으로 활용할 수 있는 멀티룸이 결합된 실용적 주거 평면으로, 효율적인 가사 동선과 개방감 있는 거실 공간을 갖추었습니다.',
        interiorImageUrl: '/src/assets/images/interior_living_84a_1797212374454.jpg',
        floorPlanImageUrl: '/src/assets/images/floorplan_isometric_84a_1797212376083.jpg',
        features: [
          '홈오피스·서재 활용 가능한 멀티 공간',
          '현관 대형 신발장 및 복도 수납장 배치',
          '주방-다용도실 일체형 세탁 동선',
          '고효율 로이유리 적용 단열·방음 특화',
        ],
      },
      {
        id: '59',
        name: '59㎡',
        pyeongLabel: '구 24평형',
        supplyCount: '221세대',
        exclusiveArea: '59.94㎡',
        supplyArea: '81.18㎡',
        structure: '실속형 4-Bay · 방 3 · 거실 · 드레스룸 · 욕실 2',
        description:
          '신혼부부와 1~3인 가구 선호도가 가장 높은 59㎡ 타입은 221세대로 공급되며, 소형 평형의 편견을 깬 4-Bay 3룸 구조와 드레스룸·욕실 2개를 모두 갖췄습니다.',
        interiorImageUrl: '/src/assets/images/interior_living_59_1797212376552.jpg',
        floorPlanImageUrl: '/src/assets/images/floorplan_isometric_84a_1797212376083.jpg',
        features: [
          '59㎡에서도 누리는 4-Bay 3룸 혁신 설계',
          '부부 욕실 및 대형 드레스룸 알찬 구성',
          '신혼부부·직장인 맞춤형 합리적 보증금',
          '일조량이 풍부한 남향 중심 동 배치',
        ],
      },
    ],
    socialLinks: {
      kakaoUrl: 'https://pf.kakao.com',
      naverBlogUrl: 'https://blog.naver.com',
      youtubeUrl: 'https://www.youtube.com',
      instagramUrl: 'https://www.instagram.com',
    },
    footerNotice:
      '본 홍보 웹사이트의 CG, 일러스트, 면적 및 내용은 소비자의 이해를 돕기 위해 제작된 것으로 인허가 과정이나 실제 시공 시 일부 변경될 수 있습니다. 정확한 임대 조건 및 잔여 세대 안내는 대표번호(1688-8768)로 문의해 주시기 바랍니다.',
  },
  seo: {
    siteTitle: '익산 센트럴카운티 공공지원민간임대 | 공식 분양홍보관 1688-8768',
    metaDescription:
      '전북 익산시 송학동 866세대 대단지 익산 센트럴카운티 공공지원민간임대. HUG 보증 안심 거주, 최대 10년 내 집처럼, KTX 익산역 인접 프리미엄 주거단지. 분양문의 1688-8768',
    keywords:
      '익산 센트럴카운티, 익산 라송 센트럴카운티, 공공지원민간임대, 익산 아파트 분양, 송학동 아파트, 익산 민간임대, 1688-8768',
    googleSiteVerification: 'GOOGLE_SITE_VERIFICATION_CODE',
    naverSiteVerification: 'NAVER_SITE_VERIFICATION_CODE',
    adsenseClientId: 'ca-pub-0000000000000000',
    enableAdSenseSlots: false,
    ogImageUrl: '/src/assets/images/hero_central_county_1797212374820.jpg',
  },
  posts: [
    {
      id: 'post-1',
      category: '모집안내',
      title: '익산 센트럴카운티 공공지원민간임대 잔여 세대 선착순 동·호수 지정 안내',
      summary:
        '전용 59㎡·84㎡ 로열층 잔여 세대 상담 및 홍보관 방문 예약이 진행 중입니다. 대표번호 1688-8768로 빠른 상담이 가능합니다.',
      content:
        '익산시 송학동 866세대 대단지 프리미엄을 누릴 수 있는 익산 센트럴카운티 공공지원민간임대주택의 잔여 세대 입주 상담이 진행되고 있습니다.\n\n만 19세 이상 대한민국 국민이라면 청약통장 유무나 주택 소유 여부와 무관하게 신청 가능하며, 거주 기간 동안 취득세·재산세 등 보유세 부담 없이 최대 10년간 안정적으로 거주하실 수 있습니다.\n\n홍보관 방문 전 대표전화(1688-8768) 또는 홈페이지 관심고객 등록을 통해 원하시는 평형대(59㎡, 84㎡ A·B·C)와 로열층 잔여 현황을 우선 안내받으실 수 있습니다.',
      imageUrl: '/src/assets/images/hero_central_county_1797212374820.jpg',
      publishedAt: '2026-12-10',
      pinned: true,
      views: 1284,
    },
    {
      id: 'post-2',
      category: '분양뉴스',
      title: 'HUG 임대보증금 100% 보증 및 취득세·재산세 0원 공공지원민간임대 장점 총정리',
      summary:
        '전세 사기 걱정 없는 HUG 보증보험 의무 가입과 연 5% 이내 임대료 상승률 제한 등 실거주자를 위한 핵심 혜택을 확인하세요.',
      content:
        '최근 주거 시장에서 가장 중요한 기준은 단연 보증금의 안전성과 주거 비용의 예측 가능성입니다.\n\n익산 센트럴카운티는 주택도시보증공사(HUG) 임대보증금 보증에 100% 가입되어 있어 입주민의 보증금을 제도적으로 보호합니다. 또한 2년 단위 계약을 통해 최대 10년까지 거주가 보장되며, 임대료 인상률 역시 관련 법령에 따라 연 5% 이내로 제한됩니다.\n\n주택 수에 합산되지 않아 무주택 청약 가점을 유지할 수 있어 내 집 마련을 준비하는 실수요자분들에게 최적의 징검다리 주거 상품으로 평가받고 있습니다.',
      imageUrl: '/src/assets/images/aerial_park_view_1797212375676.jpg',
      publishedAt: '2026-12-06',
      pinned: false,
      views: 942,
    },
    {
      id: 'post-3',
      category: '공지사항',
      title: '홍보관 방문 예약 및 주말 1:1 맞춤형 임대조건 상담 안내 (1688-8768)',
      summary:
        '원활하고 쾌적한 관람을 위해 사전 방문 예약을 권장합니다. 평일·주말 오전 10시부터 오후 6시까지 전문 상담사가 대기합니다.',
      content:
        '익산 센트럴카운티 홍보관은 주말 및 공휴일에도 정상 운영되며, 방문 고객님께 타입별 상세 모형도와 보증금·월 임대료 전환 옵션 등 1:1 맞춤형 상담을 제공해 드립니다.\n\n홈페이지 하단 [관심고객 등록]을 남겨주시거나 대표번호 1688-8768로 연락 주시면 대기 시간 없이 바로 안내받으실 수 있습니다.\n\n주소: 전북특별자치도 익산시 학곤로 154-26 (송학동 908)',
      imageUrl: '/src/assets/images/community_fitness_lounge_1797212376833.jpg',
      publishedAt: '2026-12-02',
      pinned: false,
      views: 715,
    },
    {
      id: 'post-4',
      category: '이벤트',
      title: '전용 84㎡ A·59㎡ 인기 평면 특화 수납 및 인테리어 포인트 공개',
      summary:
        '4-Bay 판상형 맞통풍 구조와 대형 드레스룸, 주방 팬트리까지 실사용 면적을 극대화한 혁신 평면 구성을 소개합니다.',
      content:
        '익산 센트럴카운티는 입주민의 라이프스타일을 세심하게 반영하여 중소형임에도 대형 평형 못지않은 공간감을 구현했습니다.\n\n주력 타입인 84㎡ A(551세대)는 4-Bay 맞통풍 판상형 구조에 다용도 알파룸과 광폭 드레스룸을 적용했으며, 59㎡(221세대) 역시 3룸·욕실 2개·드레스룸 구성으로 신혼부부와 1~3인 가족의 높은 호응을 얻고 있습니다.',
      imageUrl: '/src/assets/images/interior_living_84a_1797212374454.jpg',
      publishedAt: '2026-11-28',
      pinned: false,
      views: 638,
    },
  ],
  inquiries: [
    {
      id: 'inq-1',
      name: '김서연',
      phone: '010-4821-7732',
      interestedType: '84㎡ A',
      visitDate: '2026-12-19',
      message: '주말 오후 2시 홍보관 방문 및 전세형 임대조건 상담 희망합니다.',
      status: '접수대기',
      createdAt: '2026-12-13 14:20',
    },
    {
      id: 'inq-2',
      name: '박준혁',
      phone: '010-9104-3318',
      interestedType: '59㎡',
      visitDate: '2026-12-17',
      message: '59타입 잔여 세대 층수와 보증금 대출 가능 비율 문의드립니다.',
      status: '상담진행',
      createdAt: '2026-12-12 10:45',
    },
  ],
  updatedAt: new Date().toISOString(),
};
