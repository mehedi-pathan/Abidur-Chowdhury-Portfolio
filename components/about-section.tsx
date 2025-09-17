export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">About Me</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate Industrial Designer with over 8 years of experience crafting innovative products that
                blend form and function. My journey in design started with a fascination for how everyday objects can
                improve people's lives, and has evolved into a deep expertise in creating products that users can't bear
                to be without.
              </p>
              <p>
                Currently specializing in consumer electronics, smart devices, and sustainable product design. I believe
                in designing products that not only look beautiful but are intuitive, accessible, and environmentally
                conscious. My work on the 2025 iPhone Air represents my commitment to pushing the boundaries of what's
                possible in mobile device design.
              </p>
              <p>
                When I'm not sketching or prototyping, you'll find me exploring new materials, studying user behavior,
                or collaborating with engineers to bring impossible ideas to life. I'm passionate about mentoring young
                designers and sharing insights about the future of product design.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Design Expertise</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Product Design</span>
                    <span className="text-muted-foreground">95%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "95%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>3D Modeling</span>
                    <span className="text-muted-foreground">92%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "92%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Prototyping</span>
                    <span className="text-muted-foreground">88%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "88%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>User Research</span>
                    <span className="text-muted-foreground">85%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
