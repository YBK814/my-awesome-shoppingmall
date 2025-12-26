const team = [
  {
    name: "김민서",
    role: "크리에이티브 디렉터",
    image: "/professional-fashion-creative-director-portrait.jpg",
  },
  {
    name: "이준호",
    role: "수석 디자이너",
    image: "/fashion-designer-portrait.png",
  },
  {
    name: "박지영",
    role: "지속가능성 매니저",
    image: "/professional-sustainability-manager-portrait.jpg",
  },
  {
    name: "최서연",
    role: "프로덕션 디렉터",
    image: "/professional-production-director-portrait.jpg",
  },
]

export function Team() {
  return (
    <section id="team" className="py-20 lg:py-32 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans mb-4 tracking-tight">우리 팀</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ATELIER의 비전을 함께 만들어가는 사람들
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="relative h-[320px] mb-4 overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <h3 className="text-lg font-sans mb-1">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
