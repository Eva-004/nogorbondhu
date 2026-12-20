
import Link from "next/link";
import {
  FaBullseye,
  FaUsers,
  FaClipboardCheck,
  FaMapMarkerAlt,
  FaBell,
  FaBuilding,
} from "react-icons/fa";
import { FiArrowRight, FiShield, FiHeart } from "react-icons/fi";
import { Button } from "@heroui/react";

const features = [
  {
    icon: FaMapMarkerAlt,
    title: "Report Local Problems",
    description:
      "Report road damage, water issues, drainage problems and other public concerns with location and details.",
  },
  {
    icon: FaUsers,
    title: "Community Support",
    description:
      "Support reported problems and help bring important community issues to attention.",
  },
  {
    icon: FaBuilding,
    title: "Connect With Authorities",
    description:
      "Reports are organized by department so relevant authorities can review and handle them.",
  },
  {
    icon: FaBell,
    title: "Track Every Update",
    description:
      "Follow the progress of your reports from submission to resolution.",
  },
];

const trustPoints = [
  {
    icon: FiShield,
    title: "Responsible Review",
    description:
      "Authorities review reports before taking action, helping keep the process organized.",
  },
  {
    icon: FaClipboardCheck,
    title: "Transparent Progress",
    description:
      "Clear status updates help citizens understand what is happening with their reports.",
  },
  {
    icon: FiHeart,
    title: "Community Participation",
    description:
      "Citizens can support issues together and make community voices stronger.",
  },
];

const steps = [
  {
    number: "01",
    title: "Report",
    description: "Citizens submit a public problem with relevant details.",
  },
  {
    number: "02",
    title: "Support",
    description: "Other community members can support the reported issue.",
  },
  {
    number: "03",
    title: "Review",
    description: "The relevant authority reviews and works on the problem.",
  },
  {
    number: "04",
    title: "Resolve",
    description: "Citizens follow progress and see the final resolution.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-[#11382B]">
      {/* Introduction */}
      <section className="bg-[#EBF7F0] px-4 py-16 sm:px-6 lg:px-16">
        <div className="mx-auto w-11/12">
          <span className="text-sm font-bold uppercase tracking-widest text-[#0F6848]">
            About NogorBondhu
          </span>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Building Better Communities, Together.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#557065] sm:text-lg">
            NogorBondhu connects citizens with relevant authorities to report
            public problems, support their communities, and track progress
            towards a better living environment.
          </p>

          <div className="mt-8">
            <Link href="/reports">
              <Button
                color="success"
                size="lg"
                className="bg-[#0F6848] font-semibold text-white"
              >
                Explore Problems
                <FiArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Purpose */}
      <section className="px-4 py-16 sm:px-6 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF2E4]">
              <FaBullseye className="text-xl text-[#0F6848]" />
            </div>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Why NogorBondhu?
            </h2>

            <p className="mt-5 leading-8 text-[#557065]">
              Everyday public problems can affect the quality of life in our
              communities. But many issues remain unnoticed or are difficult
              to communicate to the right authorities.
            </p>

            <p className="mt-4 leading-8 text-[#557065]">
              NogorBondhu aims to make this process easier by giving citizens
              one place to report problems, connect with relevant departments,
              and stay informed about the progress.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D5EADF] bg-[#F5F8F6] p-6 sm:p-8">
            <h3 className="text-xl font-bold">Our Purpose</h3>

            <p className="mt-3 leading-7 text-[#557065]">
              To create a stronger connection between citizens and public
              authorities through communication, participation, and
              accountability.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Make problem reporting easier",
                "Encourage community participation",
                "Connect issues with relevant departments",
                "Make progress easier to track",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <FaClipboardCheck className="shrink-0 text-[#0F6848]" />
                  <span className="text-sm font-medium text-[#2C4E40]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-[#F5F8F6] px-4 py-16 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-[#0F6848]">
              What We Do
            </span>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Everything Starts With Your Community.
            </h2>

            <p className="mt-4 leading-7 text-[#557065]">
              We provide simple ways for citizens and authorities to work
              together on public issues.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#D5EADF] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF2E4]">
                    <Icon className="text-xl text-[#0F6848]" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#557065]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="px-4 py-16 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#0F6848]">
              Why Trust NogorBondhu
            </span>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Built Around Trust and Transparency.
            </h2>

            <p className="mt-4 leading-7 text-[#557065]">
              We believe citizens deserve a clear and organized way to
              communicate public concerns and follow their progress.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {trustPoints.map((point) => {
              const Icon = point.icon;

              return (
                <div
                  key={point.title}
                  className="rounded-2xl border border-[#D5EADF] p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DDF2E4]">
                    <Icon className="text-xl text-[#0F6848]" />
                  </div>

                  <h3 className="mt-5 font-bold">{point.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-[#557065]">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#EBF7F0] px-4 py-16 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#0F6848]">
              How It Works
            </span>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              From Reporting to Resolution.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number}>
                <span className="text-4xl font-extrabold text-[#9BD3B6]">
                  {step.number}
                </span>

                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>

                <p className="mt-2 text-sm leading-7 text-[#557065]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-16 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#0F6848] px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Your Community. Your Voice. Your NogorBondhu.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#D5EADF]">
            Be part of a community where people come together to identify
            problems and work towards meaningful change.
          </p>

          <div className="mt-7">
            <Link href="/reports">
              <Button
                size="lg"
                className="bg-white font-semibold text-[#0F6848]"
              >
                Explore Community Reports
                <FiArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
