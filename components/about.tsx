export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans mb-6 tracking-tight">우리의 이야기</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                ATELIER는 2019년 서울에서 시작된 패션 브랜드로, 시대를 초월한 디자인과 지속 가능한 제작 방식을 통해
                현대인의 일상에 의미 있는 변화를 만들어갑니다.
              </p>
              <p>
                우리는 빠르게 변하는 트렌드보다는 오래도록 사랑받을 수 있는 본질적인 아름다움을 추구합니다. 각 제품은
                엄선된 천연 소재와 장인 정신으로 제작되어 당신의 특별한 순간을 함께합니다.
              </p>
              <p>
                패션을 통해 더 나은 세상을 만든다는 믿음으로, 우리는 윤리적 생산과 환경 보호에 최선을 다하고 있습니다.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-[500px]">
            <img src="/sustainable-fashion-atelier-workspace.jpg" alt="ATELIER Workspace" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
