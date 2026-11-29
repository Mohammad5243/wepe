
import React from 'react';
import { BookOpen, Heart, Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main className="inner-page about-page">
      <div className="container about-layout">
        <div className="overline">
          <span className="micro-dot" />
          ABOUT SAFFRON & SAGE
        </div>

        <h1>
          A place for <em>everyday cooks.</em>
        </h1>

        <p className="page-lead">
          We believe a good meal doesn't need a long shopping list or a
          complicated plan. It starts with a little curiosity and ingredients
          you already know.
        </p>

        <div className="about-band">
          <div>
            <Leaf size={30} />
            <h3>Simple ingredients</h3>
            <p>Honest recipes made with approachable everyday staples.</p>
          </div>

          <div>
            <BookOpen size={30} />
            <h3>Ideas worth keeping</h3>
            <p>A growing collection of recipes you can revisit anytime.</p>
          </div>

          <div>
            <Heart size={30} />
            <h3>Cooking together</h3>
            <p>A space built around sharing everyday kitchen inspiration.</p>
          </div>
        </div>

        <div className="about-philosophy">
          <span className="section-kicker">OUR PHILOSOPHY</span>
          <h2>Good food brings people together.</h2>
          <p>
            We want to make home cooking feel simple, enjoyable and accessible.
            Every recipe is an opportunity to learn something new and create
            meaningful moments around the table.
          </p>
        </div>

        <div className="about-mission">
          <span className="section-kicker">OUR MISSION</span>
          <h2>Inspiring everyday cooking.</h2>
          <p>
            Our mission is to inspire everyone to enjoy cooking at home.
            We bring together simple recipes, helpful instructions, and
            creative ideas to make every cooking experience enjoyable.
          </p>
        </div>

        <div>
          <span className="section-kicker">BEHIND THE PROJECT</span>
          <h2>Built to make discovering recipes easier.</h2>
        </div>

        <div>
          <p>
            Saffron & Sage is a student web application created for the Web
            Applications Programming and Engineering course. This first
            milestone focuses on a responsive React interface, reusable
            components, local recipe data and interactive filtering and sorting.
          </p>

          <div className="project-team">
            <h3>Project team</h3>

            <div className="team-member">
              <span>Khalid Naji</span>
              <span>2233304</span>
            </div>

            <div className="team-member">
              <span>Abd Alrahman Kayed</span>
              <span>2435850</span>
            </div>

            <div className="team-member">
              <span>Mohammed Alshafee</span>
              <span>2439298</span>
            </div>
          </div>

          <Link to="/" className="text-arrow">
            Browse the recipes <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}
