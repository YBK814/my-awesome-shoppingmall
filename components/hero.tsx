import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background pt-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans mb-6 tracking-tight text-balance">
            시대를 초월한 디자인,
            <br />
            지속 가능한 패션
          </h1>
          <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            ATELIER는 미니멀한 아름다움과 친환경적 가치를 추구하는
            <br className="hidden md:block" />
            현대적 패션 브랜드입니다
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8">
              컬렉션 보기
              <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 bg-transparent">
              브랜드 스토리
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 -z-10">
        <img src="/minimalist-fashion-store-interior.jpg" alt="Fashion Store" className="w-full h-full object-cover opacity-10" />
      </div>
    </section>
  )
}
