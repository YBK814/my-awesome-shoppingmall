import { Button } from "@/components/ui/button"
import { Mail, MapPin, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans mb-6 tracking-tight">
              함께 만들어갈
              <br />
              이야기가 있나요?
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              협업, 제안, 문의 사항이 있으시다면 언제든 연락 주세요.
              <br />
              ATELIER 팀이 신속하게 답변드리겠습니다.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-accent mt-1" size={20} />
                <div>
                  <p className="font-medium mb-1">본사</p>
                  <p className="text-sm text-muted-foreground">
                    서울특별시 강남구 청담동 123-45
                    <br />
                    ATELIER Building
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="text-accent mt-1" size={20} />
                <div>
                  <p className="font-medium mb-1">이메일</p>
                  <p className="text-sm text-muted-foreground">hello@atelier-fashion.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="text-accent mt-1" size={20} />
                <div>
                  <p className="font-medium mb-1">전화</p>
                  <p className="text-sm text-muted-foreground">+82 2-1234-5678</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  이름
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="홍길동"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  이메일
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  메시지
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder="문의 내용을 입력해주세요"
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12">
                문의하기
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
