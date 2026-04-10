"use client";
import { useState } from "react";
import Card from "./components/Card";
import Header from "./components/Header";

export default function Home() {
   const [hovered,setHovered]=useState<number |null>(null);
  return (
   <div className="max-w-6xl mx-auto p-6">
    <Header />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
      <div
         className="relative overflow-hidden"
         onMouseEnter={() => setHovered(1)}
         onMouseLeave={()=>setHovered(null)}
      >
         <div className={hovered=== 1?"slide-out":"slide-in"}>
          <Card
            title="Start with Clarity"
            subtitle="Step into a better learning path"
            description="Overwhelmed by too many learning options?Skillshikshya provides a clear,curated roadmap from the start.Whether you're a beginner or upskilling,we have a path tailored to your growth."
            bgColor="bg-red-400"
            image="/images/image1.png"
            align="left"
            largeImage={false}
          />
         </div>

          <div className={hovered === 1 ? "slide-in absolute top-0 left-0 w-full" : "hidden"}>
            <Card
              title="Clarity Unlocked-stickers,sips,and skills all in one go!"
              subtitle=""
              description=""
              bgColor="bg-red-400"
              image="/images/image3.png"
              align="left"
              largeImage={true}
              
            />
          </div>

      </div>

      <div
         className="relative overflow-hidden"
         onMouseEnter={() => setHovered(2)}
         onMouseLeave= {()=> setHovered(null)}
      >
         <div className={hovered === 2? "slide-out":"slide-in"}>
           <Card
             title="Learn by Doing"
             subtitle="Practical skills,real projects."
             description="Theory is great,but actions is better.At SkillShikshya,you learn by doing.Hands-on projects and real-world scenarios help you build, break, and create-leading to true mastery."
             bgColor="bg-blue-500"
             image="/images/image2.png"
             align="right"
             largeImage={false}
             /> 
         </div>

          <div className={hovered === 2 ? "slide-in absolute top-0 left-0 w-full" : "hidden"}>
             <Card
              title="Focused faces-learning mode:ON!"
              subtitle=""
              description=""
              bgColor="bg-blue-500"
              image="/images/image5.png"
              align="center"
              largeImage={true}
             />
          </div>
      </div>

      <Card 
         title="Get Mentored & Supported"
         subtitle="You're not learning alone."
         description="Stuck or need feedback?SkillShikshya's community of mentors and learners has your back with live support,interactive discussions,and expert insights.You're never on your own."
         bgColor="bg-purple-500"
         image="/images/image7.png"
         align="left"
         largeImage={true}
      />

      <Card
         title="Achieve & Showcase"
         subtitle="Build your portfolio,get job-ready."
         description="Your journey ends with achievement.Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job,promotion,or your own venture."
         bgColor="bg-yellow-600"
         image="/images/image8.png"
         align="right"
         largeImage={false}

      />

    </div>
   </div>
  );
}