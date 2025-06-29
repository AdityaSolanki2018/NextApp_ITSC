import Image from 'next/image'
import React from 'react'
import Container from "@/components/Container";
import { testimonials } from '@/constants/dummy';
import { Rating } from '@mui/material';

const Testimonials = () => {
  return (
    <div className="md:flex md:flex-row-reverse mb-10">
      <div className="relative md:hidden flex justify-center motion-scale-in-[1.63] motion-translate-x-in-[3%] motion-translate-y-in-[8%] motion-opacity-in-[0%] motion-blur-in-[5px] motion-duration-[0.35s] motion-duration-[0.53s]/scale motion-duration-[0.53s]/translate motion-ease-spring-bouncier">
        {/* <Image
          src={"/images/customer-experience.png"}
          width={220}
          height={366}
          alt="worker"
          className="relative"
        /> */}
        {/* <Image
          src={"/images/blob.png"}
          width={330}
          height={280}
          alt="worker"
          className=" -z-10 absolute bottom-5 "
        />
        <Image
          src={"/icons/pattern.svg"}
          width={305}
          height={280}
          alt="worker"
          className=" -z-10 absolute bottom-5"
        /> */}
      </div>
      <div>
        <Image src={"/images/customer-experience.png"} width={570} height={570} alt='img' className='md:block' /> 
      </div>
      <div className="flex flex-col">
        <Container
          title={"Testimonials"}
          h1={"Shining Light on Our Happy Clients"}
          textAllign={"my-8 text-start"}
        />
        <div className="relative space-y-3 ">
        <Image src={"/icons/quoteillus.svg"} width={46} height={35} alt='quote' className='absolute z-20 top-0 -left-2' />
          {testimonials.map((user) => (
            <div className="text-center group  max-w-[600px]  bg-gradient-to-b from-solarYellow to-darkBlue p-0.5 bg-opacity-50 rounded-md hover:p-1 hover:scale-105 transition-all duration-300 mx-auto" key={user.id}>
              <div className="bg-white dark:bg-gray-700 rounded-md md:flex-row flex-col flex items-center p-1 group-hover:bg-blue group-hover:text-white transition-colors duration-300">
                <Image
                  src={"/images/user.png"}
                  width={150}
                  height={150}
                  alt="persona"
                  className=""
                />
                <div className='md:flex-col-reverse md:flex items-center gap-2'>
                  <h2 className="font-bold group-hover:text-white">
                    {user.userName}{" "}
                    <span className="font-medium text-sm pl-1 ">
                      {user.profession}
                    </span>
                  </h2>
                  <p className="pb-0.5 group-hover:text-white">{user.feedback}</p>
                  <Rating name="read-only" value={5} readOnly />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Testimonials
