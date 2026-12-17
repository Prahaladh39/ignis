import Image from "next/image";

const CLASSROOM_MOMENTS = [
  {
    title: "Group Activities",
    caption: "Peers collaborating on hands-on mapping and creative exercises.",
    image: "/images/illustrations/home/step-apply.jpg",
  },
  {
    title: "Experiments",
    caption: "Learning science through live observation and classroom enquiry.",
    image: "/images/illustrations/home/usp-blueprint.jpg",
  },
  {
    title: "Discussions",
    caption: "Building voice, confidence and active listening in English circles.",
    image: "/images/illustrations/home/step-discuss.jpg",
  },
  {
    title: "Collaborative Learning",
    caption: "Solving real-world problems together in joyful, inclusive teams.",
    image: "/images/illustrations/home/prog-stem-v3.jpg",
  },
];

export default function ClassroomExperienceSection() {
  return (
    <section
      id="classroom-experience"
      className="w-full bg-white border-b border-[#E8E2D7] py-10 sm:py-14"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16">
        <div className="max-w-[72ch] mb-8 sm:mb-10">
          <h2 className="font-serif text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.02em] text-[#04315D] font-normal mb-3">
            Inside an Ignis Classroom
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            Joyful, participatory classrooms where children explore ideas through group activities, experiments, discussions and teamwork.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CLASSROOM_MOMENTS.map((moment) => (
            <div
              key={moment.title}
              className="group bg-[#FAF8F5] border border-[#E8E2D7] rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:shadow-md hover:border-[#A21246]/30 transition-all duration-300"
            >
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white mb-4 border border-[#E8E2D7]/60">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 320px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <h3 className="font-serif text-[19px] font-bold text-[#04315D] mb-1.5 group-hover:text-[#A21246] transition-colors">
                  {moment.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {moment.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
