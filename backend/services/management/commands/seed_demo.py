"""Seed the site with complete starter content.

Run:  python manage.py seed_demo

Idempotent — safe to run again; existing rows are updated, not duplicated.
This fills services (with full descriptions), dentists, FAQs, approved
testimonials and two weeks of appointment slots, so a fresh install of the
site never shows empty pages. Replace names/reviews with the clinic's real
ones as they come in.
"""
from datetime import date, time, timedelta

from django.core.management.base import BaseCommand

from appointments.models import AppointmentSlot
from dentists.models import Dentist
from faqs.models import FAQ
from services.models import Service
from testimonials.models import Testimonial

SERVICES = [
    (
        "General Dentistry",
        "Complete check-ups, cleanings and fillings that keep your teeth healthy year after year.",
        "General dentistry is the foundation of a healthy smile. Your visit includes a "
        "complete oral examination, professional scaling and polishing to remove plaque "
        "and tartar, and digital X-rays when needed. Small cavities are treated early "
        "with tooth-coloured fillings, and we finish with a personal care plan — brushing, "
        "flossing and diet guidance — so problems are caught before they become painful "
        "or expensive. We recommend a check-up every six months for adults and children.",
    ),
    (
        "Teeth Whitening",
        "Safe, professional whitening that brightens your smile by several shades in a single visit.",
        "Our in-clinic whitening uses enamel-safe professional gel activated under "
        "controlled conditions, lifting stains from tea, coffee and smoking in about an "
        "hour. Unlike home kits, the treatment is supervised by a dentist, your gums are "
        "protected throughout, and sensitivity is managed before it starts. Most patients "
        "leave two to four shades brighter in a single sitting, with results that last "
        "six to twelve months depending on diet and habits.",
    ),
    (
        "Braces & Aligners",
        "Discreet orthodontic treatment that straightens teeth comfortably at any age.",
        "Crooked or crowded teeth are more than a cosmetic concern — they trap plaque and "
        "wear unevenly. We offer traditional metal braces, less visible ceramic braces, "
        "and clear aligners that can be removed for eating and brushing. Treatment starts "
        "with a full assessment and a honest timeline (typically 12–24 months), followed "
        "by short adjustment visits every 4–6 weeks. Suitable for teenagers and adults; "
        "the first consultation includes a scan and a written treatment plan.",
    ),
    (
        "Dental Implants",
        "Permanent, natural-looking replacements for missing teeth that restore full function.",
        "A dental implant replaces the root of a missing tooth with a small titanium post "
        "that bonds with the jawbone, topped by a crown matched to your natural teeth. "
        "Unlike dentures, implants do not slip, do not damage neighbouring teeth, and "
        "help prevent the bone loss that changes facial shape over time. Treatment is "
        "planned in stages — assessment and 3D imaging, implant placement, healing, then "
        "the final crown — and with normal care an implant can last decades.",
    ),
    (
        "Root Canal Treatment",
        "Gentle, microscope-guided therapy that saves your tooth and ends pain fast.",
        "When decay or injury reaches the nerve, a root canal removes the infected tissue, "
        "disinfects the canals and seals the tooth — relieving pain while keeping your "
        "natural tooth. With modern rotary instruments and proper anaesthesia, most "
        "patients are surprised by how comfortable the procedure is; it usually takes "
        "one or two visits. A crown is often recommended afterwards to protect the "
        "treated tooth for the long term.",
    ),
    (
        "Kids Dentistry",
        "Friendly, fear-free dental care designed specially for children and young patients.",
        "Children's visits are short, gentle and unhurried — we let kids explore the chair, "
        "explain everything in friendly words, and never force treatment on a frightened "
        "child. Services include first check-ups from age one, fluoride application, "
        "fissure sealants that protect new molars, and fillings for milk teeth. Parents "
        "get practical guidance on brushing, bottle habits and sugar, so healthy routines "
        "start early and dental fear never does.",
    ),
]

DENTISTS = [
    {
        "full_name": "Dr. Ahmed Raza Khan",
        "title": "BDS, MDS — Chief Dental Surgeon",
        "biography": "Dr. Ahmed leads the SmileCare team with a simple philosophy: explain "
        "everything, rush nothing, and save the natural tooth whenever possible. He "
        "specialises in implants and restorative dentistry and is known for painless "
        "root canal treatments.",
        "qualifications": "BDS, University of Health Sciences\nMDS (Operative Dentistry)\nFellowship in Implantology",
        "specializations": "Dental Implants, Root Canal Treatment, Restorative Dentistry",
        "experience_years": 14,
        "languages_spoken": "English, Urdu, Punjabi",
    },
    {
        "full_name": "Dr. Fatima Noor",
        "title": "BDS, FCPS — Orthodontist",
        "biography": "Dr. Fatima handles braces and clear aligner treatments for teenagers "
        "and adults. She believes a straight smile should also be a healthy bite, and "
        "plans every case with both in mind.",
        "qualifications": "BDS, de'Montmorency College of Dentistry\nFCPS (Orthodontics)",
        "specializations": "Braces & Aligners, Cosmetic Dentistry",
        "experience_years": 9,
        "languages_spoken": "English, Urdu",
    },
    {
        "full_name": "Dr. Bilal Hussain",
        "title": "BDS — Family & Kids Dentist",
        "biography": "Dr. Bilal looks after our youngest patients and family check-ups. His "
        "calm, playful manner turns nervous first visits into easy ones, and parents "
        "appreciate his clear, honest advice.",
        "qualifications": "BDS, University of Health Sciences\nCertificate in Pediatric Dentistry",
        "specializations": "Kids Dentistry, General Dentistry, Teeth Whitening",
        "experience_years": 7,
        "languages_spoken": "English, Urdu, Punjabi",
    },
]

FAQS = [
    (
        "How do I book an appointment?",
        "Use the Book an Appointment page: choose a service and an available slot, fill in "
        "your details, and you will receive a token (for example APT-3E19F80E). Tap the "
        "WhatsApp button to send your token to the clinic — the doctor confirms it if he "
        "is free at that slot, and you can check the status any time on the same page.",
    ),
    (
        "What does the token mean?",
        "Your token is your booking reference. Pending means the clinic has your request; "
        "Confirmed means the doctor has accepted it and the slot is reserved for you. "
        "Please arrive 10 minutes early and mention your token at reception.",
    ),
    (
        "Does teeth whitening damage the enamel?",
        "No — professional whitening at the clinic uses enamel-safe gel applied by a "
        "dentist, with your gums protected. Some patients feel mild sensitivity for a day "
        "or two, which settles on its own. Home kits with unknown strength are the risky "
        "option; supervised treatment is not.",
    ),
    (
        "Is a root canal painful?",
        "With modern anaesthesia and rotary instruments, a root canal feels similar to "
        "getting a filling. Most pain comes from the infection before treatment — the "
        "procedure itself relieves it. Mild soreness for a couple of days afterwards is "
        "normal and managed with simple painkillers.",
    ),
    (
        "How long do braces take?",
        "Most cases take 12 to 24 months depending on how much movement is needed. You "
        "will visit every 4–6 weeks for short adjustments. Clear aligners follow a "
        "similar timeline and must be worn 20–22 hours a day to stay on schedule.",
    ),
    (
        "When should my child first see a dentist?",
        "Around their first birthday, or when the first tooth appears. Early visits are "
        "short and friendly — mostly a gentle look, fluoride if needed, and guidance for "
        "parents on brushing and feeding habits.",
    ),
    (
        "What should I do in a dental emergency?",
        "For severe pain, a broken tooth or swelling, call the clinic number on this page "
        "immediately — we keep emergency slots aside each day. If a tooth is knocked out, "
        "hold it by the crown (not the root), keep it in milk or in the cheek, and reach "
        "us within the hour for the best chance of saving it.",
    ),
    (
        "Can I reschedule or cancel my appointment?",
        "Yes — contact the clinic on WhatsApp with your token as early as you can, and we "
        "will move you to another slot. Cancelling frees your slot for another patient, "
        "so please don't simply skip; a quick message is enough.",
    ),
]

TESTIMONIALS = [
    ("Ayesha Malik", 5, "I was terrified of root canals, but Dr. Ahmed explained every step and I felt nothing at all. The token booking on WhatsApp made it so easy — confirmed within the hour."),
    ("Muhammad Usman", 5, "Got my implant done here after two missing teeth. It looks and feels completely natural. Honest pricing, no unnecessary treatments suggested."),
    ("Fatima Zahra", 5, "My 6-year-old used to cry at the mention of a dentist. Dr. Bilal made her first filling feel like a game. We won't go anywhere else now."),
    ("Ali Hassan", 4, "Whitening results were visible in one sitting, exactly as promised. Clean clinic, on-time appointments, and they remind you before your visit."),
    ("Zainab Tariq", 5, "Finished my aligner treatment with Dr. Fatima last month. Straight teeth and a proper bite — worth every visit. The staff tracks everything against your token, nothing gets mixed up."),
    ("Hassan Javed", 5, "Booked at midnight from my phone, got my token, and was confirmed by morning. The check-up was thorough and the cleaning was the gentlest I've had."),
]

SLOT_TIMES = [time(9, 0), time(10, 0), time(11, 0), time(12, 0),
              time(14, 0), time(15, 0), time(16, 0)]


class Command(BaseCommand):
    help = "Seed services, dentists, FAQs, testimonials and appointment slots."

    def handle(self, *args, **options):
        for name, short, detailed in SERVICES:
            Service.objects.update_or_create(
                name=name,
                defaults={"short_description": short, "detailed_description": detailed},
            )
        for data in DENTISTS:
            Dentist.objects.update_or_create(full_name=data["full_name"], defaults=data)
        for i, (question, answer) in enumerate(FAQS, start=1):
            FAQ.objects.update_or_create(
                question=question, defaults={"answer": answer, "order": i, "is_active": True}
            )
        for name, rating, text in TESTIMONIALS:
            Testimonial.objects.update_or_create(
                patient_display_name=name,
                defaults={"rating": rating, "text": text, "is_active": True},
            )
        created = 0
        today = date.today()
        for offset in range(14):
            day = today + timedelta(days=offset)
            if day.weekday() == 6:  # clinic is closed on Sundays
                continue
            for t in SLOT_TIMES:
                _, was_created = AppointmentSlot.objects.get_or_create(date=day, time=t)
                created += was_created
        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {Service.objects.count()} services, "
                f"{Dentist.objects.count()} dentists, {FAQ.objects.count()} FAQs, "
                f"{Testimonial.objects.filter(is_active=True).count()} testimonials, "
                f"{created} new slots."
            )
        )
