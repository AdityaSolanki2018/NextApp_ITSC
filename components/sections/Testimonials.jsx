import Image from "next/image";
import Container from "@/components/Container";
import { testimonials } from "@/constants/dummy";
import { FaStar } from "react-icons/fa6";

export default function Testimonials() {
  return (
    <section className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="min-w-0 lg:col-start-2 lg:row-start-1">
        <Image src="/images/customer-experience.png" width={570} height={570} sizes="(min-width: 1024px) 40vw, 90vw" alt="" className="mx-auto block h-auto w-full max-w-[570px]" />
      </div>
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <Container title="Testimonials" h1="What our clients say" textAllign="mb-8 text-start" />
        <div className="space-y-5">
          {testimonials.map((user) => (
            <article key={user.id} className="rounded-lg bg-gradient-to-b from-solarYellow to-darkBlue p-0.5">
              <div className="flex min-w-0 flex-col items-center gap-4 rounded-md bg-white p-4 text-slate-800 dark:bg-gray-800 dark:text-white sm:flex-row sm:items-start">
                <Image src="/images/user.png" width={100} height={100} sizes="100px" alt="" className="h-auto w-24 shrink-0" />
                <div className="min-w-0 flex-1 break-words text-center sm:text-left">
                  <h3 className="font-bold">{user.userName}</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-300">{user.profession}</p>
                  <div aria-label="Rated 5 out of 5 stars" role="img" className="my-2 flex justify-center gap-1 text-amber-600 dark:text-solarYellow sm:justify-start">
                    {Array.from({ length: 5 }, (_, index) => <FaStar aria-hidden="true" key={index} />)}
                  </div>
                  <p className="text-sm leading-relaxed sm:text-base">{user.feedback}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
