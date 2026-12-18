import { useState } from "react";
import one from "../assets/one.png";
import one1 from "../assets/one1.png";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

const testimonials = [
   {
    id: -3,
    name: "Rudra Goswami",
    visa: "Canada student Visa",
    text: "Very happy to have received my Canada student visa for Fanshawe College’s Advanced Diploma in Cyber Security! My experience with Growmore Global Visa has been great. Shubham Sir, Prakash Sir, Rubina Ma’am and Juhi Ma’am were all very supportive and helpful throughout my journey. I truly appreciate their guidance and the efforts they put into my application. Thank you for being a part of this journey!"
  },
  {
    id: -2,
    name: "Yadi Patel",
    visa: "New Zealand student Visa",
    text: "I recently got my New Zealand student visa approved for the University of Auckland, and I'm really happy with the experience! Rubina ma'am and Juhi were very supportive and guided me throughout the process, from documentation to answering all my queries. Thank you to the entire Growmore Global Visa team for making my journey so smooth. Highly recommended!",
  },
  {
    id: -1,
    name: "Mayank Gandhi",
    visa: "SC500 - Dubai student visa",
    text: "I had a wonderful experience with this consultancy! The staff is extremely professional and supportive. They guided me very patiently and explained everything clearly, addressing all my doubts and concerns. Their excellent service and positive approach made the entire process smooth and stress-free. I am truly satisfied with their guidance and would highly recommend this consultancy to anyone looking for reliable and trustworthy assistance. Keep up the great work!",
  },

  {
    id: 0,
    name: "Roschelle Atienza",
    visa: "SC500 - Australia student visa",
    text: "Today is a day I’ll always remember as my student visa has finally been granted! My heartfelt thanks to Growmore and especially Rubina for their outstanding support throughout my visa journey. Rubina’s patience, professionalism and constant guidance made process smooth and stress-free. I truly appreciate  Growmore team for their reliable support and commitment. I highly recommend Growmore to anyone seeking trustworthy and professional immigration guidance!",
  },
  {
    id: 1,
    name: "Aarya Bhatt",
    visa: "United Kingdom student visa",
    text: "Hi, I’m Aarya. My UK student visa got approved in just 2 days, and I’ll be studying at the University of Greenwich! I met the Growmore team at an education expo, and that’s where my journey started. Dev Sir, Rubina Ma’am and Juhi Ma’am guided me throughout the university, interview and visa process. Everything went really smoothly, and now I’m super excited to start my new journey in the UK. Thank you, Growmore!",
  },
  {
    id: 2,
    name: "Akash Upadhya",
    visa: "SC500 - Australia student dependent visa",
    text: "We are very happy that my student dependent 500 visa was approved with Growmore Global Visa. Rubina Hajimohmed was very helpful and guided us well through the process. She made sure all documents were correct and sent on time. The communication was great with regular updates. The whole process was easy and stress-free. We recommend Growmore Global Visa to anyone needing visa help.",
  },
  {
    id: 3,
    name: "Hiya Bhatt",
    visa: "SC500 - Student Visa",
    text: "I am extremely thankful to Growmore Global Visa for helping me secure my Australian student visa smoothly, despite my case being slightly complex. The team provided clear guidance at every step, especially with documentation and SOP preparation. A special thanks to the Growmore Global Visa team for their continuous support and guidance throughout the process, even after admission.",
  },
  {
    id: 4,
    name: "Shristi Timilsena",
    visa: "SC500- Australia Student Visa",
    text: "We are delighted that my husband’s student dependent visa was successfully granted with the help of Growmore Global Visa. Throughout the entire process, the team demonstrated professionalism, expertise, and unwavering support. TThanks to their expertise, the process was smooth and stress-free. We highly recommend Growmore Global Visa to anyone seeking reliable and efficient visa assistance.",
  },
  {
    id: 5,
    name: "Mansi Pandya",
    visa: "SC500- Australia Student Visa",
    text: "Thank you to Growmore Global Visa for their prompt, genuine, and professional service. From the initial consultation and assessment, I felt confident I had the right guidance for my Australia journey. The team’s well-organised approach and strong preparation made the process smooth, and my student visa was approved incredibly quickly. I truly appreciate their dedication, transparency, and continuous support throughout.",
  },
  {
    id: 6,
    name: "Prince Modi",
    visa: "SC500 - Australia student dependent visa",
    text: "I am extremely grateful to the entire team at Growmore Global Visa for their exceptional support and guidance throughout my visa process. A special thanks to Rubina Ma’am for her outstanding assistance support at every stage of the process. Ami Ma’am and Hiya Ma’am were also very professional, responsive, and helpful.I highly recommend Growmore Global Visa to anyone looking for trustworthy consultation services.",
  },
  {
    id: 7,
    name: "Chirag Modi",
    visa: "Dubai student Visa",
    text: "I have had an wonderful experience with Growmore Global Visa. Especially Mr. Dev and team they were very helpful and informative throughout the process. And also kept me updated throughout the process and guided through each and every step. Will definitely recommend Growmore Global visa to others as well who are looking for smooth and hazzel-free process.Once again Thank you Growmore Global visa and team.",
  },
  {
    id: 8,
    name: "Dhrumin Patel",
    visa: "SC500 - Australia student visa",
    text: "Amazing services. Excellent solutions with keeping customer’s interest at first before anything. Helping customer with all they can and understanding all the priorities and situations.",
  },
  {
    id: 9,
    name: "Urvish Pathak",
    visa: "SC500 - Australia Student Visa",
    text: "Very reliable migration agent. Very supportive staff.",
  },
  {
    id: 10,
    name: "Zoya saiyed",
    visa: "other",
    text: "Very excellent staff and they consult us very nicely . I will definitely recommend this to others also . They just cleared all the doubts in my mind . Very excellent Consultancy",
  },
];

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  const visibleTestimonials = testimonials.slice(
    slideIndex * 3,
    slideIndex * 3 + 3
  );

  const totalSlides = Math.ceil(testimonials.length / 3);

  const handleNext = () => {
    if (slideIndex < totalSlides - 1) {
      const nextSlide = slideIndex + 1;

      setSlideIndex(nextSlide);
      setActiveTestimonial(nextSlide * 3);
    }
  };

  const handlePrevious = () => {
    if (slideIndex > 0) {
      const previousSlide = slideIndex - 1;

      setSlideIndex(previousSlide);
      setActiveTestimonial(previousSlide * 3);
    }
  };

  return (
    <section
      className="
        relative
        w-full
        min-h-[520px]
        bg-[#EBFFF2]
        overflow-hidden
        px-5
        sm:px-8
        md:px-10
        xl:px-0
      "
    >
      <div
        className="
          relative
          mx-auto
          w-full
          max-w-[1440px]
          min-h-[520px]
        "
      >
        {/* =====================================================
            LEFT SIDE - CLIENT LIST
        ====================================================== */}

        <div
          className="
            relative
            w-full
            mt-[25px]
            pb-[30px]

            md:mt-[40px]

            lg:absolute
            lg:top-[55px]
            lg:left-[98px]
            lg:w-[430px]
            lg:h-[430px]
            lg:mt-0
            lg:pb-0
          "
        >
          {/* =====================================================
              CLIENT TESTIMONIALS HEADING
          ====================================================== */}

          <div
            className="
              flex
              items-center
              gap-[10px]
              mb-[25px]
              lg:ml-[-70px]
              xl:ml-0
              xl:mt-0
            "
          >
            <span
              className="
                text-[28px]
                sm:text-[36px]
                md:text-[40px]
                lg:text-[40px]
                leading-tight
                text-[#338292]
              "
            >
              Client
            </span>

            <span
              className="
                text-[32px]
                sm:text-[40px]
                md:text-[45px]
                lg:text-[60px]
                leading-tight
                font-bold
                text-[#5B9E7D]
                mt-[-5px]
              "
            >
              Testimonials
            </span>
          </div>

          {/* =====================================================
              SECTION HEADING
          ====================================================== */}

          <div className="mb-[10px] sm:mb-[18px] lg:ml-[-70px] xl:ml-0">
            <p
              className="
                text-[18px]
                sm:text-[21px]
                md:text-[23px]
                lg:text-[23px]
                xl:text-[25px]
                leading-tight
                font-semibold
                text-[#338292]
              "
            >
              Journeys Made Simple
            </p>

            <p
              className="
                mt-2
                text-[18px]
                sm:text-[21px]
                md:text-[23px]
                lg:text-[23px]
                xl:text-[25px]
                leading-tight
                font-semibold
                text-[#009966]
              "
            >
              Real Stories of Global Visa Success
            </p>
          </div>

          {/* =====================================================
              CLIENT SLIDES
          ====================================================== */}

          <div className="relative lg:ml-[-70px] xl:ml-0">
            <div
              className="
                flex
                flex-col
                gap-[8px]
                mt-4
              "
            >
              {visibleTestimonials.map((testimonial) => {
                const actualIndex = testimonials.findIndex(
                  (item) => item.id === testimonial.id
                );

                const isActive =
                  activeTestimonial === actualIndex;

                return (
                  <button
                    key={testimonial.id}
                    type="button"
                    onClick={() =>
                      setActiveTestimonial(actualIndex)
                    }
                    className={`
                      flex
                      items-center
                      w-full
                      max-w-[300px]
                      h-[62px]
                      sm:h-[65px]
                      xl:h-[68px]
                      rounded-[8px]
                      border
                      px-[8px]
                      text-left
                      cursor-pointer
                      transition-all
                      duration-300

                      ${
                        isActive
                          ? "border-[#C9E3EA] bg-[#F2F9FC] shadow-sm"
                          : "border-[#D9E4E8] bg-[#F8FBFC]"
                      }
                    `}
                  >
                    {/* Avatar */}
                    <div
                      className={`
                        flex
                        items-center
                        justify-center
                        w-[32px]
                        h-[32px]
                        sm:w-[36px]
                        sm:h-[36px]
                        rounded-full
                        text-[16px]
                        sm:text-[18px]
                        font-medium
                        shrink-0

                        ${
                          isActive
                            ? "bg-[#C5F1FA] text-[#338292]"
                            : "bg-[#E9EEF2] text-[#75828A]"
                        }
                      `}
                    >
                      {testimonial.name.charAt(0)}
                    </div>

                    {/* Details */}
                    <div className="ml-[8px] flex-1 min-w-0">
                      <p
                        className={`
                          text-[12px]
                          sm:text-[13px]
                          md:text-[14px]
                          font-semibold
                          truncate

                          ${
                            isActive
                              ? "text-[#338292]"
                              : "text-[#61727A]"
                          }
                        `}
                      >
                        {testimonial.name}
                      </p>

                      <p
                        className="
                          text-[10px]
                          sm:text-[11px]
                          md:text-[12px]
                          text-[#75828A]
                          truncate
                        "
                      >
                        {testimonial.visa}
                      </p>
                    </div>

                    {/* Dot */}
                    <span
                      className={`
                        w-[7px]
                        h-[7px]
                        sm:w-[8px]
                        sm:h-[8px]
                        mr-3
                        sm:mr-4
                        rounded-full
                        shrink-0

                        ${
                          isActive
                            ? "bg-[#009BB5]"
                            : "bg-[#D1DCE0]"
                        }
                      `}
                    />
                  </button>
                );
              })}
            </div>

            {/* =====================================================
                ARROWS
            ====================================================== */}

            <div
              className="
                flex
                items-center
                gap-[10px]
                mt-[18px]
                ml-0
              "
            >
              {/* Previous */}
              <button
                type="button"
                onClick={handlePrevious}
                disabled={slideIndex === 0}
                className="
                  flex
                  items-center
                  justify-center
                  w-[34px]
                  h-[34px]
                  sm:w-[38px]
                  sm:h-[38px]
                  rounded-full
                  border
                  border-[#C9E3EA]
                  text-[#338292]
                  disabled:opacity-30
                  disabled:cursor-not-allowed
                  hover:bg-white
                  transition
                "
              >
                <FaArrowLeft className="w-4 h-4" />
              </button>

              {/* Slide Indicators */}
              <div className="flex items-center gap-[5px]">
                {Array.from({ length: totalSlides }).map(
                  (_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setSlideIndex(index);
                        setActiveTestimonial(index * 3);
                      }}
                      className={`
                        h-[8px]
                        rounded-full
                        transition-all

                        ${
                          slideIndex === index
                            ? "bg-[#338292] w-[16px]"
                            : "bg-[#C9E3EA] w-[8px]"
                        }
                      `}
                    />
                  )
                )}
              </div>

              {/* Next */}
              <button
                type="button"
                onClick={handleNext}
                disabled={slideIndex === totalSlides - 1}
                className="
                  flex
                  items-center
                  justify-center
                  w-[34px]
                  h-[34px]
                  sm:w-[38px]
                  sm:h-[38px]
                  rounded-full
                  border
                  border-[#C9E3EA]
                  text-[#338292]
                  disabled:opacity-30
                  disabled:cursor-not-allowed
                  hover:bg-white
                  transition
                "
              >
               <FaArrowRight  className="w-4 h-4"/>
              </button>
            </div>
          </div>
        </div>

        {/* =====================================================
            RIGHT SIDE - TESTIMONIAL CARD
        ====================================================== */}

        <div
          className="
            relative
            pt-[15px]
            mb-10
            mx-auto
            w-full
              lg:absolute
              lg:top-[130px]
              xl:top-[110px]
              lg:left-[760px]
              xl:left-[700px]
              lg:pt-0
              lg:mx-0
              lg:w-auto
          "
        >
          {/* =====================================================
              TESTIMONIAL CARD
          ====================================================== */}

          <div
            className="
              relative
              w-full
              max-w-[510px]
              min-h-[330px]
              h-auto
              mt-[25px]
              mx-auto
              rounded-[30px]
              bg-[linear-gradient(90deg,#C3FFC5,#D5F3FF)]
              pt-[45px]
              px-[30px]
              pb-[85px]

              sm:px-[40px]

              lg:w-[480px]
              lg:h-[300px]
              lg:mt-[20px]
              lg:ml-[-220px]
              lg:mx-0

              xl:w-[510px]
              xl:h-[330px]
              xl:mt-[20px]
              xl:ml-0
              xl:mx-0
            "
          >
            {/* =====================================================
                OPENING QUOTE
            ====================================================== */}

            <img
              src={one}
              alt="Opening quote"
              className="
                absolute
                top-[3px]
                left-[-10px]
                w-[45px]
                h-[28px]
                object-contain

                sm:left-[-12px]
                sm:w-[50px]
                sm:h-[30px]

                md:left-[-15px]
                md:w-[50px]
                md:h-[30px]

                xl:left-[-10px]
                xl:w-[50px]
                xl:h-[30px]
              "
            />

            {/* =====================================================
                TESTIMONIAL TEXT
            ====================================================== */}

            <p
              className="
                mt-[5px]
                text-center
                text-[13px]
                leading-[140%]
                text-[#338292]
                italic

                sm:text-[14px]
                sm:leading-[135%]

                md:text-[15px]
                md:leading-[135%]

                xl:text-[18px]
                xl:leading-[120%]
              "
            >
              {testimonials[activeTestimonial].text}
            </p>

            {/* =====================================================
                CLIENT DETAILS
            ====================================================== */}

            <div
              className="
                absolute
                bottom-[20px]
                left-0
                w-full
                px-4
                text-center

                sm:bottom-[22px]

                xl:bottom-[25px]
              "
            >
              <p
                className="
                  text-[15px]
                  font-semibold
                  text-[#338292]

                  sm:text-[17px]

                  md:text-[18px]

                  xl:text-[20px]
                "
              >
                {testimonials[activeTestimonial].name}
              </p>

              <p
                className="
                  text-[11px]
                  font-semibold
                  text-[#338292]

                  sm:text-[12px]

                  md:text-[14px]

                  xl:text-[16px]
                "
              >
                {testimonials[activeTestimonial].visa}
              </p>
            </div>

            {/* =====================================================
                CLOSING QUOTE
            ====================================================== */}

            <img
              src={one1}
              alt="Closing quote"
              className="
                absolute
                bottom-[2px]
                right-[-10px]
                w-[45px]
                h-[28px]
                object-contain
                rotate-[-180]

                sm:right-[-12px]
                sm:w-[50px]
                sm:h-[30px]

                md:right-[-15px]
                md:w-[50px]
                md:h-[30px]

                xl:right-[-10px]
                xl:w-[50px]
                xl:h-[30px]
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;