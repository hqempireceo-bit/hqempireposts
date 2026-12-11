C="\n\nWhatsApp us at +60 11 6231 1501 or send us a message.\nWebsite: hqempireconsultancy.com"
full_ig="""Monday. Already full. For years, Monday morning at Kak Ros's salon started the same way: two hours of weekend messages, replied one by one, and half the people had already gone somewhere else.

This Monday she made a coffee first.

When she opened her booking page at 7am, the week was already taking shape. A hair colour booked on Saturday night. A blow dry for a wedding on Sunday at 11pm. Another treatment just after 1am. Each customer saw a free slot, chose it and got a confirmation, without waiting for anyone to reply.

She did not stay up. She did not chase anyone. The bookings came in while she rested.

That is what a simple booking page is for: it works the hours you do not, so your week starts with appointments instead of a pile of messages.

If you run a salon or spa and want your Mondays to look like this, comment CONSULT or DM us CONSULT for a free 30 minute consultation.

(Sample booking page shown for illustration.)"""+C+"\n\n#salonmalaysia #salonpj #smallbusinessmalaysia #bookingsystem #HQEmpire"
full_fb="""A question for salon and spa owners: what does your Monday morning look like?

For Kak Ros it used to mean two hours of replying to weekend messages, and finding out that many of those customers had already booked elsewhere. Now she opens a simple booking page with her coffee. Saturday night, a hair colour. Sunday at 11pm, a blow dry for a wedding. Just after 1am, another treatment. Each customer picked a free slot and got a confirmation without waiting for her.

Nothing about her work changed. She simply stopped being the only way to book.

We help small businesses in the Klang Valley set up simple booking websites that take appointments while you rest. Comment CONSULT or DM us CONSULT for a free 30 minute consultation. (Sample booking page shown.)"""+C+"\n\n#SalonMalaysia #SmallBusinessMalaysia #HQEmpire"
full_tt="""Monday. Already full. Salon booking page Malaysia: the week booked itself while she slept, Saturday night, Sunday 11pm, 1am.

Start the week with bookings, not messages. Comment CONSULT for a free 30 minute consultation."""+C+"\n\n#salonmalaysia #bisneskecil #bookingsystem #HQEmpire"
hi_ig="""Hi. Then nothing. Siti's back had been aching all week. At 10pm she finally decided to book a massage for Saturday, found a spa she liked and tapped the WhatsApp button.

An empty chat opened. She typed "hi" and then stopped. Which treatment was right? Was Saturday even possible? It felt like too many questions to ask a stranger at night, so she closed the chat. The spa saw one word and nothing else.

The next spa's website had the same WhatsApp button, but it opened with a message already written for her: back massage, Saturday, 3pm. She only had to press send, and the spa confirmed in one reply.

1. Most customers are not difficult, they are unsure how to start.
2. A ready message removes that first awkward step.
3. A booking form beside the button catches the ones who prefer not to chat.

If you run a spa or salon and want more of those chats to turn into bookings, comment CONSULT or DM us CONSULT for a free 30 minute consultation.

(Sample website shown for illustration.)"""+C+"\n\n#spamalaysia #smallbusinessmalaysia #whatsappbusiness #websitemalaysia #HQEmpire"
hi_fb="""For spa and salon owners: how many of your WhatsApp chats stop at "hi"?

Siti wanted a massage for her aching back. She tapped a spa's WhatsApp button, typed "hi", and then did not know what to ask, so she closed it. The next spa's website opened WhatsApp with the message already filled in: the treatment, the day and a time. She pressed send and was booked in one reply.

It is a small change, but it helps the shy, the tired and the unsure, which is most people at 10pm.

We help small businesses in the Klang Valley set up simple websites with booking forms and WhatsApp buttons that make the first message easy. Comment CONSULT or DM us CONSULT for a free 30 minute consultation. (Sample website shown.)"""+C+"\n\n#SpaMalaysia #SmallBusinessMalaysia #HQEmpire"
hi_tt="""Hi. Then nothing. WhatsApp booking for spas in Malaysia: she typed hi, did not know what to say, and left.

The next spa's button opened with the message already written. One tap, booked. Comment CONSULT for a free 30 minute consultation."""+C+"\n\n#spa #bisneskecil #whatsappbusiness #HQEmpire"
ph_ig="""Closed. Still booking. Most people plan their week at night, once the kids are asleep and the phone is finally theirs. That is when they look for a salon, a clinic or a class. If all they can do is send a message and wait, many of them book the next place that lets them pick a time.

A simple booking page fixes that. It shows your real free slots, takes a name and a phone number, and confirms straight away. You lock up, go home and rest, and the bookings keep coming in.

Comment CONSULT or DM us CONSULT for a free 30 minute consultation.

(Sample booking page shown for illustration.)"""+C+"\n\n#smallbusinessmalaysia #bookingsystem #salonmalaysia #websitemalaysia #HQEmpire"
ph_fb="""Your shop closes at 7. Your customers do not stop looking for you at 7.

A lot of people only get time to plan their week late at night. That is when they look for a salon, a clinic or a tuition class. If the only option is "message us", many of them will not wait for a reply in the morning. They book whoever lets them choose a time there and then.

That is what a simple booking page is for: your real free slots, a name and a phone number, and an instant confirmation. The shutter is down, you are at home, and the bookings still come in.

Comment CONSULT or send us a message with CONSULT for a free 30 minute consultation. (Sample booking page shown.)"""+C+"\n\n#SmallBusinessMalaysia #KlangValley #HQEmpire"
import json;json.dump({k:v for k,v in globals().items() if k.endswith(('_ig','_fb','_tt'))},open('caps.json','w'),indent=1)
for k,v in json.load(open('caps.json')).items():
  assert '—' not in v and '–' not in v and ' - ' not in v, k
print('ok')
