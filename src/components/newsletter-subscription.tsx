"use client";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function WeeklyAINewsletter() {
  return (
    <div className="bg-black text-white">
      {/* Newsletter Section */}
      <section className="py-16 bg-black text-white" id="subscribe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row">
            {/* Left side - Content */}
            <div className="w-full lg:w-1/2 lg:pr-8">
              <div className="space-y-6">
                <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold leading-tight">
                  <span className="text-blue-700 block">Weekly AI Newsletter:</span>
                  <span className="text-white block mt-3">Subscribe Today</span>
                </h1>

                <p className="text-lg md:text-xl leading-relaxed text-gray-300">
                  Cut through the noise with curated insights on groundbreaking AI
                  tools, trending stories, and more. Join 130,000+ professionals
                  navigating the AI revolution.
                </p>
              </div>
            </div>
            
            {/* Right side - Form */}
            <div className="hidden lg:block lg:w-1/2">
              <div className="bg-gray-900 p-8 rounded-lg">
                <form
                  action="https://emails.lla.in/subscribe"
                  method="POST"
                  acceptCharset="utf-8"
                  className="space-y-8"
                >
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />

                  <Input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                  />

                  {/* Honeypot field for spam prevention */}
                  <div style={{ display: "none" }}>
                    <label htmlFor="hp">HP</label>
                    <input type="text" name="hp" id="hp" />
                  </div>

                  {/* Hidden required fields */}
                  <input
                    type="hidden"
                    name="list"
                    value="68GRsk325uhvP08mY8Mxmw"
                  />
                  <input type="hidden" name="subform" value="yes" />

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transition-all duration-300"
                    size="lg"
                  >
                    Submit
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
          2025 Nivedan Rathi. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
