---
title: Contact
layout: default.njk
---
<div class="contactLeft">
                <div>
                    <h1>Need to contact me?</h1>
                    <!--<h3>Try the form, or email me.</h3>-->
                </div>
                <div>
                    <p>If you need to reach out, you can use the contact form to contact me.</p>
                </div>
            </div>
            <div class="contactRight">
                <form class="contactForm" name="Contact" action="/pages/success.html" netlify-honeypot="bot-field"
                    data-netlify-recaptcha="true" method="POST" netlify>
                    <p>Email:</p><input type="email" placeholder="contactme@email.com" name="Email" id="Email">
                    <p>Subject:</p><input type="text" placeholder="Lorem ipsum." name="Subject" id="Subject">
                    <p>Message:</p><textarea name="Message"
                        placeholder="Lorem ipsum odor amet, consectetuer adipiscing elit." id=""></textarea>
                    <div class="minibar">
                        <button class="special">
                            <div data-netlify-recaptcha="true"></div>
                        </button>
                        <button type="submit">Send</button>
                    </div>
                </form>
            </div>