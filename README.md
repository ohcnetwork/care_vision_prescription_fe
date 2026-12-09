# CARE Vision Prescription

Write spectacle and contact lens prescriptions in CARE the way you would on an optometry pad. CARE Vision Prescription adds a prescription section to CARE questionnaires, laid out by eye and lens type, with checks that catch common entry mistakes. The prescription is saved with the patient's encounter.

![Writing a spectacle prescription for both eyes in a CARE form](https://raw.githubusercontent.com/ohcnetwork/care_vision_prescription_fe/care-3.1/docs/screenshots/spectacles.png)

## What you can do

- **Prescribe spectacles and contact lenses together**, for the right eye (OD) and the left eye (OS). Fill in only the eyes and lens types you are prescribing.
- **Enter the standard values:** sphere or power, cylinder, axis and add, plus horizontal and vertical prism with their base direction.
- **See each lens at a glance.** Beside each eye, the prescription is written out in the usual notation. A small dial draws the cylinder axis, and the equivalent prescription in the other cylinder form is shown.
- **Save typing.** **Copy right to left** fills the left eye from the right. **Transpose cylinder** converts between plus and minus cylinder.
- **Specify contact lens fit:** back curve, diameter, wear duration, colour and brand.
- **Add a note to any lens**, such as the lens design or coatings.
- **Record the prescription status** (Draft, Active, Cancelled or Entered in error) and the date it was written.

![Contact lens powers, fitting details and lens notes](https://raw.githubusercontent.com/ohcnetwork/care_vision_prescription_fe/care-3.1/docs/screenshots/contact-lenses.png)

## Checks before saving

CARE checks the prescription before the form is saved, and points to the field that needs attention:

- Values must follow the usual optical steps.
- A cylinder needs an axis, and an axis needs a cylinder.
- Prism amounts need a base direction.
- Each eye can have only one spectacle lens and one contact lens.
- The date written cannot be in the future.

A blank field means "not prescribed", not zero. Enter `0` for a plano value.

## In the patient's record

After you save the form, the prescription appears in the encounter's **Responses** as clear tables for spectacles and contact lenses, with any lens notes. It also prints with the rest of the form.

![The saved prescription in the encounter's Responses tab](https://raw.githubusercontent.com/ohcnetwork/care_vision_prescription_fe/care-3.1/docs/screenshots/saved-record.png)

## Getting started

CARE Vision Prescription needs CARE 3.1 or later.

1. A CARE administrator installs **CARE Vision Prescription** from the Apps page.
2. Whoever builds your forms opens a questionnaire in the questionnaire editor and adds two questions of type **Group**: **Vision prescription details** (status and date) and **Vision lens specifications** (the lens tables).
3. Clinicians fill the form from the patient's encounter as usual.

The prescription is stored as ordinary CARE questionnaire answers, following the structure of the HL7 FHIR VisionPrescription standard. No extra server setup is needed.

---

For developers: [DEVELOPMENT.md](https://github.com/ohcnetwork/care_vision_prescription_fe/blob/care-3.1/DEVELOPMENT.md) covers setup, building and styling, and [SCHEMA.md](https://github.com/ohcnetwork/care_vision_prescription_fe/blob/care-3.1/SCHEMA.md) describes the saved data. Licensed under MIT.
