import NumberAnimation from '../animation/NumberAnimation';
import RevealAnimation from '../animation/RevealAnimation';

const Counter = () => {
  return (
    <section className="xl:py-[100px] lg:py-[80px] py-12">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="py-6 bg-secondary dark:bg-background-6 rounded-2xl px-5">
            <div className="flex flex-col md:flex-row items-center">
              <div className="flex items-center justify-center flex-col gap-4 flex-1/3 py-[22px]">
                <div className="px-14.5 py-3.5 bg-ns-green rounded-full w-fit">
                  <p className="text-heading-4 lg:text-heading-3 text-secondary flex items-center">
                    <NumberAnimation number={11} speed={1500} interval={100} rooms={2} />
                  </p>
                </div>
                <p className="text-white text-heading-6 text-center">Core Digital Services</p>
              </div>
              <div className="flex items-center justify-center flex-col gap-4 flex-1/3 py-[22px]">
                <div className="px-14.5 py-3.5 bg-ns-green rounded-full w-fit">
                  <p className="text-heading-4 lg:text-heading-3 text-secondary flex items-center">
                    <NumberAnimation number={38} speed={1600} interval={100} rooms={2} />
                  </p>
                </div>
                <p className="text-white text-heading-6 text-center">Tamil Nadu Districts Served</p>
              </div>
              <div className="flex items-center justify-center flex-col gap-4 flex-1/3 py-[22px]">
                <div className="px-14.5 py-3.5 bg-ns-green rounded-full w-fit">
                  <p className="text-heading-4 lg:text-heading-3 text-secondary flex items-center">
                    <NumberAnimation number={36} speed={1600} interval={100} rooms={2} />
                  </p>
                </div>
                <p className="text-white text-heading-6 text-center">Indian States &amp; UTs Covered</p>
              </div>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

Counter.displayName = 'Counter';
export default Counter;
