const collections = [
  {
    title: "Spring/Summer 2025",
    description: "자연에서 영감을 받은 가벼운 실루엣과 부드러운 색감",
    image: "/minimalist-spring-fashion-collection.jpg",
  },
  {
    title: "Fall/Winter 2024",
    description: "따뜻함과 우아함을 동시에 담은 계절의 컬렉션",
    image: "/minimalist-winter-fashion-collection.jpg",
  },
  {
    title: "Essential Collection",
    description: "일상의 모든 순간을 위한 타임리스 베이직",
    image: "/minimalist-essential-clothing-collection.jpg",
  },
]

export function Collections() {
  return (
    <section id="collections" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans mb-4 tracking-tight">컬렉션</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">계절을 담은 특별한 컬렉션</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div key={collection.title} className="group cursor-pointer">
              <div className="relative h-[400px] mb-4 overflow-hidden">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-sans mb-2">{collection.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{collection.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
