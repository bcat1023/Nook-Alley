---
title: Projects
layout: default.njk
---
<link rel="stylesheet" href="/src/css/projects.css">
<div class="flexContainer">
    <div class="projectList">
        <div>
            <h1>Projects</h1>
        </div>
        <div>
            <ul class="projectSelector">
                <h2>Live & Active</h2>
                <li onmouseover="projectShowcase(2)" class="projectSelectorItem">
                    <h3>QRMachine</h3>
                    <h4>Screwed over by a bad QR code? Try QRMachine</h4>
                    <div id="roller2" class="projectRollup">
                        <div class="projectRollupText">
                            <p>The internet is flooded with "free" QR code generators plagued with free trials, expiring
                                codes, hidden fees, ads, and invasive tracking. I used one of these and hastly skipped over the fine print,
                                a few days later, all the qr codes I had already printed out on my flyers had stopped working! They wanted
                                me to pay a monthly subscription to reactivate them, so I build this instead. QRMachine generates regular
                                old QR codes that can't be deactivated, or spied on.
                            </p>
                        </div>
                        <a href="//qr.nookalley.com"><button>Launch</button></a>
                        <a href="//github.com/bcat1023/qrmachine" target="_blank"><button>Source
                                Code</button></a>
                    </div>
                </li>
                <br>
                <li onmouseover="projectShowcase(4)" class="projectSelectorItem">
                    <h3>Cisco VEN401-AT</h3>
                    <h4>Hacking the VEN401</h4>
                    <div id="roller4" class="projectRollup">
                        <div class="projectRollupText">
                            <p>Years ago Cisco made the VEN401-AT/Cisco VEN401-NA, a 802.11n AP built for older wireless
                                routers to enable them for wireless IPTV streaming for AT&T customers. These devices
                                serve no purpose now that modern routers have much better AP's, and U-verse no longer exists!
                            </p>
                            <p>However, with just a little work, these little toaster looking devices can easily be repurposed into
                                your own AP! Or a wireless bridge! Or almost anything you want.
                            </p>
                            <h5><span class="award">&nbsp;<i class="fa-sharp fa-solid fa-pen-clip"></i> Second
                                    Edition coming soon&nbsp;</span></h5>
                        </div>
                        <a
                            href="https://docs.google.com/document/d/1dYh6EBXbHVa62xbV0kKYK2lhr8NVUnofzA4SeqlNhhw/edit?tab=t.0"><button>Launch</button></a>
                    </div>
                </li>
                <br>
                <h2>Coming Soon</h2>
                <li onmouseover="projectShowcase(5)" class="projectSelectorItem">
                    <h3>FCC-ID Lookup Tool</h3>
                    <h4>Get FCC info for your projects</h4>
                    <div id="roller5" class="projectRollup">
                        <div class="projectRollupText">
                            <p>Find Test Reports, Internal and External Photos, Schematics, Declarations,
                                Letters
                                and more summited to the FCC.</p>
                        </div>
                        <a href="#are_you_illiterate?"><button>Coming Soon</button></a>
                    </div>
                </li>
                <br>
                <br>
                <h2>Legacy / Archived</h2>
                <li onmouseover="projectShowcase(1)" class="projectSelectorItem">
                    <h3>Titan Network <span class="award"><i class="fa-regular fa-star" aria-hidden="true"></i>
                            Crowd Favorite</span></h3>
                    <h4>Titan Network, your site for games since 2019</h4>
                    <div id="roller1" class="projectRollup">
                        <div class="projectRollupText">
                            <p>Play games such as Slope, Papa games, Super Mario-64, Street Fighter and more
                                here on Titan Network.</p>
                        </div>
                        <a href="//titan.nookalley.com"><button>Launch</button></a>
                        <a href="//github.com/bcat1023/Titan-Network" target="_blank"><button>Source
                                Code</button></a>
                    </div>
                </li>
                <br>
                <h2>Currently Down :(</h2>
                <li onmouseover="projectShowcase(0)" class="projectSelectorItem">
                    <h3>Paradoxical</h3>
                    <h4>Navigating tough conversations, one indirect response at a time.</h4>
                    <div id="roller0" class="projectRollup">
                        <div class="projectRollupText">
                            <p>Let's say you did something you know you shouldn't have done, perhaps you ate your roommates leftovers(again). If they ask you if you ate them, you need a clever way out!
                                That's what Paradoxical is, it generates a Paradox you can use to get out of the truth.
                            </p>
                            <p>Note: This project was built when AI was still newer, and was just an experiment for me, inspired by the paradox Pinocchio tells in Shrek the Third. This project was NOT vibecoded, it's backend just uses a model to generate paradoxes, and is just a way for me to experiement with AI models.</p>
                            <p>Paradoxical is an AI powered website, its goal is to help you for when when
                                clarity
                                isn't your friend, and ambiguity is your ally.</p>
                        </div>
                        <a href="https://paradoxical.nookalley.com"><button>Launch</button></a>
                        <a href="https://github.com/bcat1023/paradoxical" target="_blank"><button>Source
                                Code</button></a>
                    </div>
                </li>
                <br>
                <li onmouseover="projectShowcase(3)" class="projectSelectorItem">
                    <h3>The Idea Grails</h3>
                    <h4>Vote for which project I should make next.</h4>
                    <div id="roller3" class="projectRollup">
                        <div class="projectRollupText">
                            <p>The Idea Grials is where I dump my idea's for projects to be voted on by the
                                community, Help decide what I make next.</p>
                        </div>
                        <a href="//ideagrail.nookalley.com"><button>Launch</button></a>
                        <a href="//github.com/bcat1023/The-Idea-Grail" target="_blank"><button>Source
                                Code</button></a>
                    </div>
                </li>
            </ul>
        </div>
    </div>
    <div class="iMacContainer">
        <div class="iMac">
            <video autoplay playsinline muted loop class="projectShowcase" id="projectVideo">
                <source id="projectVideoSrc0" src="/src/videos/webm/default.webm" type="video/webm">
                <source id="projectVideoSrc1" src="/src/videos/legacy/default.mp4" type="video/mp4">
            </video>
        </div>
    </div>
</div>
</div>
<script src="/src/js/projects.js" type="text/javascript"></script>