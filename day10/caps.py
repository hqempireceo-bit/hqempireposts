C="\n\nWhatsApp us at +60 11 6231 1501 or send us a message.\nWebsite: hqempireconsultancy.com"
d={}
d['rsvp_ig']="""200 guests. 40 replies. Every wedding planner knows this week: the card went out, the caterer wants a final number, and most guests have not replied properly.

Meet Aina. Three days before the wedding she is still chasing guests on WhatsApp one by one. Who is coming, how many, any allergies.

Then she sends one Smart RSVP link instead.
1. Guests tap it and add their name, how many are coming and their meal.
2. Aina's screen counts every reply live.
3. Every answer sits in one place, ready for the caterer.

Fewer late nights and an exact head count. Save this for your next wedding.

Comment CONSULT or DM us CONSULT for a free 30 minute consultation.

(Sample RSVP page shown for illustration.)"""+C+"\n\n#weddingplannermalaysia #rsvp #weddingmalaysia #smartrsvp #HQEmpire"
d['rsvp_fb']="""Wedding planners, this one is for you.

The card goes out on WhatsApp. A few people reply properly, many do not, and the caterer still needs a final number. So you chase guests one by one, late at night.

Smart RSVP replaces that with one link. Guests confirm their name, how many are coming and their meal, and you watch the count update live, every answer in one place.

Comment CONSULT or send us a message with CONSULT for a free 30 minute consultation. (Sample RSVP page shown.)"""+C+"\n\n#WeddingPlannerMalaysia #SmartRSVP #HQEmpire"
d['rsvp_tt']="""200 guests. 40 replies. Smart RSVP for wedding planners in Malaysia: one link, guests reply in seconds, and you see the live count.

Comment CONSULT for a free 30 minute consultation."""+C+"\n\n#weddingplanner #rsvp #kahwin #HQEmpire"
d['ngo_ig']="""He wanted to donate. He could not find you. Before anyone donates, sponsors or signs a contract, they search your name first.

Encik Farid searched a foundation's name and found an old Facebook page with no way to give, so he gave somewhere else. Not because the work was worse, just because there was nothing to show.

A clear website gives NGOs and companies that proof:
1. Who you are and the work you do.
2. The team behind it.
3. A simple form to donate or enquire.

Companies need the same: clients check you out before every meeting.

Comment CONSULT or DM us CONSULT for a free 30 minute consultation.

(Sample website shown for illustration.)"""+C+"\n\n#ngomalaysia #corporatewebsite #websitemalaysia #nonprofit #HQEmpire"
d['ngo_fb']="""For NGOs and companies: what does someone find when they search your name?

A donor, a sponsor or a corporate buyer almost always checks you online before they commit. If all they find is an old social media page with no way to give or get in touch, it is hard for them to say yes, even if your work is excellent.

A clear website changes that: your mission or services, the people behind them, and an easy way to donate or enquire.

Comment CONSULT or send us a message with CONSULT for a free 30 minute consultation. (Sample website shown.)"""+C+"\n\n#NGOMalaysia #CorporateWebsite #HQEmpire"
d['ngo_tt']="""He wanted to donate. He could not find you. Websites for NGOs and companies in Malaysia: donors and clients check you online first.

Give them a site they can trust. Comment CONSULT for a free 30 minute consultation."""+C+"\n\n#ngo #websitemalaysia #corporate #HQEmpire"
d['visa_ig']="""New hire starts Monday. Her visa is not ready. For most HR teams, visa paperwork is a side job on top of a full time job.

Meet Daniel, an HR manager. He is chasing forms, letters and appointments while his new engineer waits abroad.

We handle visas for companies, for staff coming to Malaysia and staff going abroad:
1. One contact for the whole process.
2. A clear checklist of what is needed.
3. An update at every step.

So HR gets back to HR.

Comment CONSULT or DM us CONSULT for a free 30 minute consultation."""+C+"\n\n#visamalaysia #hrmalaysia #corporatemalaysia #workpermit #HQEmpire"
d['visa_fb']="""For HR managers and business owners: is a visa holding up your next hire?

Bringing a specialist in from overseas, or sending your own staff abroad for a project, usually lands on someone who already has a full time job. Forms, letters, appointments, all while the start date gets closer.

We handle visas for companies. One contact, a clear checklist, and an update at every step, so you can get back to running the business.

Comment CONSULT or send us a message with CONSULT for a free 30 minute consultation."""+C+"\n\n#HRMalaysia #CorporateMalaysia #HQEmpire"
d['visa_tt']="""New hire starts Monday. Visa not ready. Visa services for companies in Malaysia: staff coming in or going abroad, one contact and an update at every step.

Comment CONSULT for a free 30 minute consultation."""+C+"\n\n#visa #hr #corporate #HQEmpire"
d['post_ig']="""Here is everything we build for your business, in one place.

1. Websites for businesses, NGOs and corporates.
2. Booking websites, so customers can book any time.
3. Smart RSVP for weddings and events.
4. CRM and business systems.
5. Apps built around how you work.
6. Social media marketing.
7. Visa services for companies.

Not sure which one you need? That is what the free 30 minute consultation is for.

Tap the link in our bio: hqempireconsultancy.com"""+C+"\n\n#hqempire #websitemalaysia #smallbusinessmalaysia #smartrsvp #socialmediamarketing"
d['post_fb']="""Everything we build, in one place.

1. Websites for businesses, NGOs and corporates
2. Booking websites, so customers can book any time
3. Smart RSVP for weddings and events
4. CRM and business systems
5. Apps built around how you work
6. Social media marketing
7. Visa services for companies

Not sure where to start? Book a free 30 minute consultation and we will work it out with you."""+C+"\n\n#SmallBusinessMalaysia #HQEmpire"
import json;json.dump(d,open('caps.json','w'),indent=1)
for k,v in d.items(): assert '—' not in v and '–' not in v and ' - ' not in v and not __import__('re').search(r'\bRM ?[0-9]',v),k
print('ok',len(d))
