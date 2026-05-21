import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Footer } from '@/components/footer'
import { ContentSection, HighlightBox, TextCard, BulletList } from '@/components/content-section'
import { Card } from '@/components/ui/card'
import { Quiz } from '@/components/quiz'
import { quizQuestions } from '@/lib/quiz-data'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />

      {/* 1. Đặt vấn đề */}
      <ContentSection id="intro" title="Đặt Vấn Đề">
        <div className="space-y-6">
          <p className="text-lg leading-relaxed">
            Trong bối cảnh hiện nay, sự phát triển mạnh mẽ của trí tuệ nhân tạo (AI) đang làm thay đổi sâu sắc hầu hết các lĩnh vực của đời sống xã hội như giáo dục, lao động, truyền thông, quản trị và cả cách con người suy nghĩ về chính mình. Công nghệ mang lại nhiều cơ hội phát triển nhưng đồng thời cũng đặt ra những vấn đề mới về định hướng giá trị sống của con người.
          </p>

          <HighlightBox>
            <strong>Câu hỏi then chốt:</strong> Liệu con người đang thật sự làm chủ công nghệ để phục vụ cuộc sống hay đang dần bị cuốn theo chính những công cụ do mình tạo ra?
          </HighlightBox>

          <p className="text-lg leading-relaxed">
            Hiện nay, nhiều người có xu hướng nhầm lẫn giữa mục tiêu và phương tiện khi xem công nghệ, nghề nghiệp, tiền bạc hay danh tiếng là đích đến cuối cùng của cuộc sống, trong khi những giá trị cốt lõi như hạnh phúc, phẩm giá và sự phát triển toàn diện của con người lại bị xem nhẹ.
          </p>

          <TextCard title="Tại sao vận dụng tư tưởng Hồ Chí Minh?">
            <p>
              Từ thực tiễn đó, việc vận dụng tư tưởng Hồ Chí Minh về chủ nghĩa xã hội và con đường quá độ lên chủ nghĩa xã hội để nhìn nhận mối quan hệ giữa mục tiêu và phương tiện trong thời đại AI có ý nghĩa lý luận và thực tiễn sâu sắc.
            </p>
          </TextCard>
        </div>
      </ContentSection>

      {/* 2. Cơ sở lý thuyết */}
      <ContentSection id="theory" title="Cơ Sở Lý Thuyết">
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">2.1 Quan Niệm Của Hồ Chí Minh Về Chủ Nghĩa Xã Hội</h3>

            <TextCard title="a. Chủ nghĩa xã hội là xã hội vì con người">
              <p className="mb-4">
                Theo Hồ Chí Minh, chủ nghĩa xã hội không chỉ là một mô hình kinh tế hay chính trị mà trước hết là một xã hội phục vụ con người. Mục tiêu cao nhất của chủ nghĩa xã hội là:
              </p>
              <BulletList items={[
                'Giải phóng con người khỏi áp bức, bóc lột',
                'Xóa bỏ đói nghèo và bất công',
                'Đem lại tự do, hạnh phúc cho nhân dân'
              ]} />
              <p className="mt-4 italic">
                "Nếu nước độc lập mà dân không được hưởng hạnh phúc, tự do thì độc lập cũng không có nghĩa lý gì."
              </p>
            </TextCard>

            <TextCard title="b. Chủ nghĩa xã hội là xã hội công bằng, dân chủ và nhân văn">
              <p className="mb-4">
                Hồ Chí Minh cho rằng xã hội xã hội chủ nghĩa phải:
              </p>
              <BulletList items={[
                'Bảo đảm quyền làm chủ của nhân dân',
                'Thực hiện công bằng xã hội',
                'Tạo điều kiện để mọi người được học tập, lao động và phát triển'
              ]} />
              <p className="mt-4">
                Chủ nghĩa xã hội không chỉ hướng tới tăng trưởng kinh tế mà còn chú trọng nâng cao đạo đức, xây dựng đời sống văn hóa, và phát triển con người toàn diện.
              </p>
            </TextCard>

            <TextCard title="c. Chủ nghĩa xã hội gắn liền với độc lập dân tộc">
              <p className="mb-4">
                Đây là luận điểm cốt lõi trong tư tưởng Hồ Chí Minh:
              </p>
              <BulletList items={[
                'Độc lập dân tộc là điều kiện tiên quyết để xây dựng chủ nghĩa xã hội',
                'Chủ nghĩa xã hội là con đường bảo vệ vững chắc độc lập dân tộc',
                'Nếu chỉ có độc lập mà nhân dân vẫn nghèo khổ, bất công thì cách mạng chưa hoàn thành'
              ]} />
            </TextCard>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">2.2 Tư Tưởng Về Con Đường Quá Độ Lên Chủ Nghĩa Xã Hội</h3>

            <TextCard title="a. Quá độ là quá trình lâu dài và khó khăn">
              <p>
                Hồ Chí Minh nhận thức rõ Việt Nam đi lên chủ nghĩa xã hội từ một nước nông nghiệp lạc hậu, kinh tế nghèo nàn và chịu hậu quả của chiến tranh, thuộc địa. Vì vậy, quá trình quá độ không thể nóng vội hay máy móc.
              </p>
            </TextCard>

            <TextCard title="b. Kiên định mục tiêu nhưng linh hoạt về phương pháp">
              <p className="mb-4 font-semibold text-accent">
                Đây là điểm đặc sắc trong tư tưởng Hồ Chí Minh.
              </p>
              <p className="mb-4">
                Người luôn kiên định mục tiêu: độc lập dân tộc, chủ nghĩa xã hội, hạnh phúc của nhân dân.
              </p>
              <p className="mb-4">
                Tuy nhiên, Hồ Chí Minh không tuyệt đối hóa bất kỳ mô hình hay cách làm cố định nào. Người nhấn mạnh cần:
              </p>
              <BulletList items={[
                'Xuất phát từ thực tiễn Việt Nam',
                'Vận dụng sáng tạo chủ nghĩa Mác – Lênin',
                'Tránh giáo điều và rập khuôn'
              ]} />
              <p className="mt-4 text-sm italic text-muted-foreground">
                Điều đó thể hiện tư duy: mục tiêu là bất biến nhưng con đường và phương thức có thể linh hoạt.
              </p>
            </TextCard>

            <TextCard title="c. Không tuyệt đối hóa hình thức hay công cụ">
              <p className="mb-4">
                Hồ Chí Minh luôn cảnh báo nguy cơ giáo điều, máy móc, và đặt hình thức cao hơn mục tiêu thực chất. Theo Người, cơ chế, chính sách, công nghệ hay mô hình tổ chức đều chỉ là phương tiện.
              </p>
              <HighlightBox>
                Nếu các phương tiện đó không phục vụ con người thì sẽ mất ý nghĩa. Quan điểm này vẫn còn nguyên giá trị trong bối cảnh hiện nay khi công nghệ, AI và kinh tế thị trường phát triển mạnh mẽ.
              </HighlightBox>
            </TextCard>
          </div>
        </div>
      </ContentSection>

      {/* 3. Cơ sở vận dụng */}
      <ContentSection id="application" title="Cơ Sở Vận Dụng">
        <div className="space-y-8">
          <TextCard title="3.1 Bối cảnh hiện nay: Con người đứng trước nhiều lựa chọn">
            <p className="mb-4">
              Trong thời đại AI và toàn cầu hóa, con người có nhiều cơ hội phát triển hơn bao giờ hết. Công nghệ làm thay đổi:
            </p>
            <BulletList items={[
              'Cách học tập',
              'Cách làm việc',
              'Cách giao tiếp',
              'Cách định nghĩa thành công'
            ]} />
            <p className="mt-4">
              Ngày nay, con người có thể học trực tuyến ở bất cứ đâu, làm việc toàn cầu, sử dụng AI để hỗ trợ sáng tạo, xây dựng thương hiệu cá nhân, và kiếm tiền từ nhiều nền tảng khác nhau.
            </p>
          </TextCard>

          <TextCard title="3.3 Điểm khác biệt: &quot;Mục tiêu hóa công cụ&quot;">
            <p className="mb-4 font-semibold text-accent">
              Công cụ ngày càng mạnh và hấp dẫn
            </p>
            <p className="mb-4">
              Ngày nay, AI, mạng xã hội và công nghệ số không chỉ là công cụ hỗ trợ mà còn tạo ra tiền bạc, danh tiếng, quyền lực, ảnh hưởng xã hội. Điều này khiến con người dễ nhầm lẫn giữa phương tiến và mục tiêu.
            </p>
            <p className="font-semibold text-accent mt-6 mb-2">
              Con người bắt đầu xem công cụ là đích đến
            </p>
            <p className="mb-4">
              Nhiều người hiện nay học chỉ để cạnh tranh, làm việc chỉ để kiếm tiền, sử dụng AI chỉ để tối đa hiệu suất, xây dựng hình ảnh cá nhân chỉ để được công nhận.
            </p>
            <HighlightBox>
              Khi đó, công nghệ trở thành mục tiêu, hiệu suất trở thành giá trị tối cao, tiền bạc trở thành thước đo duy nhất. Con người dễ rơi vào trạng thái mất phương hướng, cô đơn và thiếu ý nghĩa sống.
            </HighlightBox>
          </TextCard>

          <TextCard title="3.5 Yêu cầu đặt ra hiện nay">
            <p className="mb-4">
              Trong bối cảnh AI và toàn cầu hóa, điều quan trọng nhất không phải là sở hữu công nghệ mạnh đến đâu hay kiếm được bao nhiêu tiền, mà là con người đang hướng tới điều gì.
            </p>
            <p className="mb-4 font-semibold">
              Theo tinh thần tư tưởng Hồ Chí Minh:
            </p>
            <BulletList items={[
              'Công cụ phải phục vụ mục tiêu',
              'Phương tiện phải phục vụ con người',
              'Phát triển phải gắn với giá trị nhân văn'
            ]} />
          </TextCard>
        </div>
      </ContentSection>

      {/* 4. Giải pháp */}
      <ContentSection id="solutions" title="Giải Pháp Và Bài Học">
        <div className="space-y-8">
          <HighlightBox>
            Từ tư tưởng Hồ Chí Minh có thể rút ra bài học rằng con người cần xác định cho mình một mục tiêu sống rõ ràng, nhân văn và phù hợp với hoàn cảnh cá nhân, xem đó như kim chỉ nam cho mọi lựa chọn trong cuộc sống.
          </HighlightBox>

          <p className="text-lg leading-relaxed">
            Trong xã hội hiện đại, AI và công nghệ có thể hỗ trợ rất lớn cho học tập, lao động và sáng tạo. Tuy nhiên, nếu không có định hướng giá trị đúng đắn, con người rất dễ chạy theo xu hướng, áp lực cạnh tranh và đánh mất ý nghĩa thật sự của sự phát triển.
          </p>

          <Card className="bg-accent/10 border-accent p-8">
            <h3 className="text-xl font-bold text-primary mb-6">Cần phải:</h3>
            <BulletList items={[
              'Kiên định với mục tiêu sống đã lựa chọn',
              'Linh hoạt trong cách thực hiện',
              'Biết sử dụng công nghệ như công cụ phục vụ con người',
              'Cân bằng giữa thành công vật chất và đời sống tinh thần'
            ]} />
          </Card>

          <p className="text-lg leading-relaxed">
            Đối với bản thân, mục tiêu dài hạn không chỉ là có công việc ổn định hay thu nhập cao mà còn là phát triển bản thân toàn diện, có khả năng tạo ra giá trị cho xã hội và sống một cuộc đời có ý nghĩa.
          </p>

          <HighlightBox>
            AI, công nghệ hay nghề nghiệp vì thế chỉ nên được xem là phương tiện hỗ trợ cho việc học tập, sáng tạo và nâng cao năng lực, chứ không phải đích đến cuối cùng của cuộc sống.
          </HighlightBox>
        </div>
      </ContentSection>

      {/* 5. Kết luận */}
      <ContentSection id="conclusion" title="Kết Luận">
        <div className="space-y-6">
          <p className="text-lg leading-relaxed">
            Bối cảnh AI và toàn cầu hóa mang lại nhiều cơ hội phát triển nhưng cũng đặt con người trước nguy cơ đánh mất định hướng giá trị. Tư tưởng Hồ Chí Minh về chủ nghĩa xã hội và con đường quá độ lên chủ nghĩa xã hội cho thấy một bài học quan trọng:
          </p>

          <Card className="bg-primary/10 border-primary p-8">
            <p className="text-center text-xl font-bold text-primary">
              Có thể linh hoạt về con đường và phương thức,<br />
              nhưng phải kiên định mục tiêu vì con người.
            </p>
          </Card>

          <p className="text-lg leading-relaxed">
            Ngày nay, khi công nghệ ngày càng phát triển mạnh mẽ, con người càng cần phân biệt rõ đâu là phương tiện và đâu là mục tiêu cuối cùng. Nếu không, con người rất dễ bị cuốn vào việc tối ưu công cụ mà quên mất ý nghĩa thật sự của sự phát triển: sống hạnh phúc hơn, nhân văn hơn và phát triển toàn diện hơn.
          </p>
        </div>
      </ContentSection>

      {/* Quiz Section */}
      <section id="quiz" className="py-20 md:py-32 bg-gradient-to-b from-secondary/5 to-background scroll-mt-20">
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground tracking-tight">
              Kiểm Tra Kiến Thức
            </h2>
            <p className="text-lg text-muted-foreground">
              Đã hiểu rõ nội dung bài viết? Hãy thử sức với bài quiz dưới đây
            </p>
          </div>
          <Quiz questions={quizQuestions} />
        </div>
      </section>

      <Footer />
    </div>
  )
}
