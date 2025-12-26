import { Leaf, Users, Award, Heart } from "lucide-react"

const values = [
  {
    icon: Leaf,
    title: "지속 가능성",
    description: "친환경 소재와 윤리적 생산 방식으로 지구를 생각하는 패션을 만듭니다.",
  },
  {
    icon: Award,
    title: "장인 정신",
    description: "섬세한 손길과 오랜 노하우로 완성되는 프리미엄 품질을 자랑합니다.",
  },
  {
    icon: Users,
    title: "투명성",
    description: "생산 과정부터 유통까지 모든 단계를 투명하게 공개합니다.",
  },
  {
    icon: Heart,
    title: "진정성",
    description: "유행을 좇기보다 진정한 아름다움과 가치를 담은 제품을 만듭니다.",
  },
]

export function Values() {
  return (
    <section id="values" className="py-20 lg:py-32 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans mb-4 tracking-tight">우리의 가치</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ATELIER를 특별하게 만드는 네 가지 핵심 가치
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div key={value.title} className="bg-card p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 text-accent mb-6">
                <value.icon size={32} />
              </div>
              <h3 className="text-xl font-sans mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
