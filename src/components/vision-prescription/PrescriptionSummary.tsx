import { useTranslation } from "../../hooks/useTranslation";
import { DURATION_LABELS, EYES, PRODUCTS } from "../../lib/constants";
import {
  type LensSpecification,
  type PrismPlane,
  type VisionPrescription,
  formatDate,
  formatNumeric,
  getLens,
  getPrism,
  getProduct,
} from "../../lib/prescription";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

const SUMMARY_TABLE =
  "min-w-[620px] [&_th]:p-2 [&_th]:whitespace-normal print:min-w-0 print:table-fixed print:text-[9pt] print:[&_td]:p-[0.35rem] print:[&_td]:wrap-anywhere print:[&_th]:p-[0.35rem] print:[&_th]:wrap-anywhere print:[&_tr]:break-inside-avoid print:[&_tr]:break-after-avoid";

interface PrescriptionSummaryProps {
  prescription: VisionPrescription;
  note?: string;
  showStatus?: boolean;
}

export function PrescriptionSummary({
  prescription,
  note,
  showStatus = true,
}: PrescriptionSummaryProps) {
  const { t, i18n } = useTranslation();
  const warning =
    prescription.status === "draft"
      ? "draft_warning"
      : prescription.status !== "active"
        ? "not_active_warning"
        : undefined;
  const prismText = (
    lens: LensSpecification | undefined,
    plane: PrismPlane,
  ) => {
    const prism = lens && getPrism(lens, plane);
    if (!prism) return "-";
    return `${formatNumeric(prism.amount)} ${prism.base ? t(prism.base) : t("not_recorded")}`;
  };

  return (
    <div
      data-slot="vision-summary"
      className="space-y-4 print:**:data-[slot=table-container]:overflow-visible"
      data-prescription-status={prescription.status}
    >
      {showStatus && (
        <dl className="grid grid-cols-2 gap-3 text-sm md:grid-cols-3 print:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">
              {t("dateWritten")}
            </dt>
            <dd className="mt-1 font-medium">
              {prescription.dateWritten
                ? formatDate(prescription.dateWritten, i18n.resolvedLanguage)
                : t("not_recorded")}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{t("status")}</dt>
            <dd className="mt-1 font-medium">
              {showStatus ? t(prescription.status) : t("not_recorded")}
            </dd>
          </div>
        </dl>
      )}
      {showStatus && warning && (
        <p
          role="alert"
          className="rounded-md border border-destructive/40 p-3 text-sm font-medium text-destructive"
        >
          {t(warning)}
        </p>
      )}
      {PRODUCTS.filter((product) =>
        prescription.lensSpecification.some(
          (lens) => getProduct(lens) === product,
        ),
      ).map((product) => (
        <section key={product} className="space-y-2">
          <h4 className="text-sm font-semibold print:break-inside-avoid print:break-after-avoid">
            {t(product)}
          </h4>
          <Table aria-label={t(product)} className={SUMMARY_TABLE}>
            <TableHeader>
              <TableRow>
                <TableHead>{t("eye")}</TableHead>
                <TableHead className="text-right">
                  {t(product === "lens" ? "sphere_unit" : "power_unit")}
                </TableHead>
                <TableHead className="text-right">
                  {t("cylinder_unit")}
                </TableHead>
                <TableHead className="text-right">{t("axis_unit")}</TableHead>
                <TableHead className="text-right">{t("add_unit")}</TableHead>
                <TableHead className="text-right">
                  {t("prism_horizontal")}
                </TableHead>
                <TableHead className="text-right">
                  {t("prism_vertical")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {EYES.map((eye) => {
                const lens = getLens(prescription, product, eye);
                return (
                  <TableRow key={eye}>
                    <TableHead scope="row" className="text-foreground">
                      {t(eye)}{" "}
                      <span className="font-mono font-normal text-muted-foreground">
                        ({t(`${eye}_short`)})
                      </span>
                    </TableHead>
                    <TableCell className="text-right font-mono tabular-nums">
                      {formatNumeric(
                        lens?.[product === "lens" ? "sphere" : "power"],
                        true,
                      )}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {formatNumeric(lens?.cylinder, true)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {formatNumeric(lens?.axis)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {formatNumeric(lens?.add, true)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {prismText(lens, "horizontal")}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {prismText(lens, "vertical")}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          {product === "contact" && (
            <Table aria-label={t("contact_details")} className={SUMMARY_TABLE}>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("eye")}</TableHead>
                  <TableHead className="text-right">
                    {t("back_curve_unit")}
                  </TableHead>
                  <TableHead className="text-right">
                    {t("diameter_unit")}
                  </TableHead>
                  <TableHead className="text-right">{t("duration")}</TableHead>
                  <TableHead>{t("color")}</TableHead>
                  <TableHead>{t("brand")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {EYES.map((eye) => {
                  const lens = getLens(prescription, "contact", eye);
                  const duration = lens?.duration;
                  return (
                    <TableRow key={eye}>
                      <TableHead scope="row" className="text-foreground">
                        {t(eye)}
                      </TableHead>
                      <TableCell className="text-right font-mono tabular-nums">
                        {formatNumeric(lens?.backCurve)}
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">
                        {formatNumeric(lens?.diameter)}
                      </TableCell>
                      <TableCell className="text-right">
                        {duration
                          ? `${formatNumeric(duration.value)} ${duration.code ? t(DURATION_LABELS[duration.code]) : t("not_recorded")}`
                          : "-"}
                      </TableCell>
                      <TableCell className="whitespace-pre-wrap">
                        {lens?.color || "-"}
                      </TableCell>
                      <TableCell className="whitespace-pre-wrap">
                        {lens?.brand || "-"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
          {prescription.lensSpecification
            .filter((lens) => getProduct(lens) === product)
            .map((lens) =>
              lens.note?.map((entry, index) => (
                <p
                  key={`${lens.eye}-${index}`}
                  className="text-sm whitespace-pre-wrap"
                >
                  <strong>
                    {t(lens.eye)} — {t("note")}:{" "}
                  </strong>
                  {entry.text}
                </p>
              )),
            )}
        </section>
      ))}
      {note && (
        <section className="space-y-1 text-sm">
          <h4 className="font-medium">{t("note")}</h4>
          <p className="break-words whitespace-pre-wrap">{note}</p>
        </section>
      )}
    </div>
  );
}
