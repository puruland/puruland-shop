// 아기감성 브랜드 — 순서대로 보여요.
// 각 브랜드 대표상품은 products.js 에 category: "아기감성브랜드", bb: "브랜드이름" 으로 넣어요.
window.BRANDS = [
  { name: "치즈실내복", desc: "실내복 원탑! 만 원대라 쟁이기 딱인데, 디자인도 귀여워요!" },
  { name: "더로하", desc: "삼 개월부터 입히는 니트 맛집!" },
  { name: "메론스위치", desc: "빈티지 곰 니트로 엄마랑 시밀러룩!" },
  { name: "해피프린스", desc: "동화 같은 스페인 감성." },
  { name: "두두앤솜", desc: "피부에 닿는 순면 기본템." },
  { name: "로엄버", desc: "도트 실내복이 시그니처!" },
  { name: "드타미프로젝트", desc: "컬러감은 예술, 디자인은 푸루맘 최애!" },
  { name: "올라올라", desc: "자연 컬러에 방방핏이 귀여워요." },
  { name: "아프리콧 스튜디오", desc: "디자이너 아빠가 만들어서 디테일이 달라요." },
  { name: "아보", desc: "겉에 걸친 조끼 하나로 코디 완성!" },
  { name: "오뉴데이", desc: "귀여운 포인트템! 근데 품절이 진짜 빨라요." },
  { name: "프레젠트프로젝트", desc: "기저귀가방이 메인인 패브릭 맛집!" },
  { name: "삠뽀요", desc: "만 원에서 삼만 원대, 가성비 계절템까지." }
];

// 일상템 > 세탁템 (products.js 뒤에 이어 붙어요)
window.PRODUCTS = (window.PRODUCTS || []).concat([
  {
    id: "laundry-ato-bleach",
    type: "추천템",
    partner: "coupang",
    category: "일상템",
    sub: "세탁템",
    name: "폴메디슨 키즈 아토 표백제 + 계량스푼 세트 1kg",
    mom: "아기 옷 누런 얼룩엔 과탄산! 국내산 100%라 아기 빨래에도 안심",
    sale: "12,300원",
    link: "https://link.coupang.com/a/jkIJPlSJJk",
    img: "img/laundry-ato1.svg",
    emoji: "🧺"
  },
  {
    id: "laundry-mamilu-soda",
    type: "추천템",
    partner: "coupang",
    category: "일상템",
    sub: "세탁템",
    name: "맘스럽 과탄산소다 버킷 초대용량 8kg",
    mom: "8kg 버킷이라 쟁여두고 팍팍! 세탁조 청소까지 한 통으로 끝",
    tag: "31%",
    sale: "14,990원",
    price: "21,900원",
    link: "https://link.coupang.com/a/jkHkmaVxkW",
    img: "img/laundry-mamilu.svg",
    emoji: "🧺"
  },
  {
    id: "laundry-momchoice-soda",
    type: "추천템",
    partner: "coupang",
    category: "일상템",
    sub: "세탁템",
    name: "엄마의선택 과탄산소다 표백제 1kg 3개",
    mom: "지퍼백이라 덜어 쓰기 편해요! 흰 아기옷 삶은 듯 뽀얗게",
    tag: "51%",
    sale: "11,880원",
    price: "24,300원",
    link: "https://link.coupang.com/a/jkIFXtxgWW",
    img: "img/laundry-momchoice.svg",
    emoji: "🧺"
  }
]);

document.write('<script src="products-bag.js?v=20261215"><\/script>');
