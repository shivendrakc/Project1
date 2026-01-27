import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Tilt } from 'react-tilt';
import './LandingPage.css';

export default function LandingPage() {
    const navigate = useNavigate();

    const handleSubscribe = (e) => {
        e.preventDefault();
        // Simulate "Subscribe" then redirect to app
        navigate('/dashboard');
    };

    const handleLearnMore = () => {
        navigate('/dashboard');
    };

    // Tilt options
    const defaultOptions = {
        reverse: false,  // reverse the tilt direction
        max: 35,     // max tilt rotation (degrees)
        perspective: 1000,   // Transform perspective, the lower the more extreme the tilt gets.
        scale: 1.1,    // 2 = 200%, 1.5 = 150%, etc..
        speed: 1000,   // Speed of the enter/exit transition
        transition: true,   // Set a transition on enter/exit.
        axis: null,   // What axis should be disabled. Can be X or Y.
        reset: true,    // If the tilt effect has to be reset on exit.
        easing: "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
    };

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="home">
                <div className="description">
                    <h1 className="title">
                        <span className="gradient-text">Forge Your Legacy</span> with GymLog
                    </h1>
                    <p className="paragraph">
                        Stop guessing, start progressing. Track your workouts, analyze your history, and build the physique you've always wanted with the ultimate companion for your fitness journey.
                    </p>
                    <form id="form" autoComplete="off" onSubmit={handleSubscribe} className="form-container">
                        <button type="submit" className="btn" aria-label="submit">
                            <span>Get Started</span>
                            <ArrowRight size={20} />
                        </button>
                    </form>
                </div>

                <div className="users-color-container">
                    <span className="item" style={{ "--i": 1 }}></span>
                    <img className="item"
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&auto=format&fit=crop&q=60"
                        style={{ "--i": 2 }} alt="Gym User" />
                    <span className="item" style={{ "--i": 3 }}></span>
                    <img className="item"
                        src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&auto=format&fit=crop&q=60"
                        style={{ "--i": 4 }} alt="Gym User" />

                    <img className="item"
                        src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&auto=format&fit=crop&q=60"
                        style={{ "--i": 10 }} alt="Gym User" />
                    <span className="item" style={{ "--i": 11 }}></span>
                    <img className="item"
                        src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60"
                        style={{ "--i": 12 }} alt="Gym User" />
                    <span className="item" style={{ "--i": 5 }}></span>

                    <span className="item" style={{ "--i": 9 }}></span>
                    <img className="item"
                        src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=500&auto=format&fit=crop&q=60"
                        style={{ "--i": 8 }} alt="Gym User" />
                    <span className="item" style={{ "--i": 7 }}></span>
                    <img className="item"
                        src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&auto=format&fit=crop&q=60"
                        style={{ "--i": 6 }} alt="Gym User" />
                </div>
            </section>

            {/* Features / Cards Section */}
            <section className="card-container" id="card-container">
                <div className="slider-wrapper">
                    <Tilt options={defaultOptions} className="card">
                        <div className="content">
                            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&auto=format&fit=crop&q=60"
                                alt="Analytics" />
                            <h1>Track Progress</h1>
                            <p>
                                Visualize your gains with intuitive charts. See your strength skyrocket over time.
                            </p>
                            <button className="btn-grad" onClick={handleLearnMore}>
                                <span>Learn More</span>
                            </button>
                        </div>
                    </Tilt>

                    <Tilt options={defaultOptions} className="card">
                        <div className="content">
                            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&auto=format&fit=crop&q=60"
                                alt="Workouts" />
                            <h1>Custom Workouts</h1>
                            <p>
                                Build and save your own routines. Flexibility to match your training style.
                            </p>
                            <button className="btn-grad" onClick={handleLearnMore}>
                                <span>Learn More</span>
                            </button>
                        </div>
                    </Tilt>

                    <Tilt options={defaultOptions} className="card">
                        <div className="content">
                            <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60"
                                alt="History" />
                            <h1>History Log</h1>
                            <p>
                                Never forget a PR again. Keep a detailed history of every session.
                            </p>
                            <button className="btn-grad" onClick={handleLearnMore}>
                                <span>Learn More</span>
                            </button>
                        </div>
                    </Tilt>
                </div>
            </section>
        </div>
    );
}
