const meetups = [
  {
    id: 1,
    title: "정자동 점심 같이 드실 분",
    place: "정자동 카페거리",
    people: "2/4",
    startsIn: "20분 후",
    distance: "1.2km",
    category: "🍜 식사",
  },
  {
    id: 2,
    title: "탄천 산책 1시간",
    place: "탄천 입구",
    people: "3/5",
    startsIn: "35분 후",
    distance: "850m",
    category: "🚶 산책",
  },
  {
    id: 3,
    title: "커피 수다",
    place: "분당 중앙공원 근처",
    people: "1/4",
    startsIn: "1시간 후",
    distance: "1.8km",
    category: "☕ 카페",
  },
];

function MeetupCard({ meetup }: { meetup: typeof meetups[number] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
          {meetup.category}
        </span>
        <span className="text-sm text-slate-500">{meetup.distance}</span>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{meetup.title}</h3>
      <p className="mt-2 text-sm text-slate-600">{meetup.place}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-700">
        <span className="rounded-full bg-slate-100 px-3 py-1">참여 {meetup.people}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">{meetup.startsIn}</span>
      </div>
      <button className="mt-5 w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
        참여하기
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-amber-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white/90 p-8 shadow-lg shadow-amber-200/30 backdrop-blur-sm md:p-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
              번개 모임
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              오늘 심심한 동네 사람을 바로 연결하는 초경량 번개 플랫폼
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700">
              지금, 가까운 곳에서 가볍게. 긴 관계가 아니라 즉석에서 만나는 동네 번개를 빠르게 발견하고 참여하세요.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              근처 번개 보기
            </button>
            <button className="rounded-full border border-slate-900 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
              번개 만들기
            </button>
          </div>
        </section>

        <section className="rounded-[2rem] bg-white/90 p-6 shadow-lg shadow-slate-200/50 backdrop-blur-sm md:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">근처 번개</h2>
              <p className="mt-2 text-sm text-slate-600">
                10~20분 거리를 우선으로 한 동네 번개 모임 목록입니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-slate-700">
              <span className="rounded-full bg-slate-100 px-3 py-1">동네 느낌</span>
              <span className="rounded-full bg-slate-100 px-3 py-1">실제 만남</span>
              <span className="rounded-full bg-slate-100 px-3 py-1">부담 없는 참여</span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {meetups.map((meetup) => (
              <MeetupCard key={meetup.id} meetup={meetup} />
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-white/90 p-8 shadow-lg shadow-amber-200/30 backdrop-blur-sm md:p-10">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">지금 필요한 건</h2>
              <p className="mt-3 text-slate-700">
                복잡한 커뮤니티가 아니라, 가까운 곳에서 부담 없이 만날 수 있는 한 번의 번개입니다.
              </p>
            </div>
            <ul className="grid gap-3">
              {[
                "지금",
                "가까운 곳에서",
                "가볍게",
                "부담 없이",
                "실제로 만나는 것",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}