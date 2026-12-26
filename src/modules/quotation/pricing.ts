import Decimal from 'decimal.js';
import type { CurrencyCode, QuotationItemEntity, TaxMode } from '@shared-types/index';

Decimal.set({ precision: 28, rounding: Decimal.ROUND_HALF_UP });

export interface PricedItemInput {
  id?: string;
  productId?: string | null;
  skuSnapshot: string;
  nameSnapshot: string;
  descriptionSnapshot?: string;
  unitSnapshot: string;
  qty: string | number;
  unitPrice: string | number;
  discountPercent?: string | number;
  imageId?: string | null;
}

export interface PricingCalculationResult {
  items: QuotationItemEntity[];
  subtotal: string;
  itemDiscountTotal: string;
  billDiscountPercent: string;
  billDiscountAmount: string;
  totalBeforeTax: string;
  taxAmount: string;
  grandTotal: string;
  grandTotalThaiText: string;
}

export const toDecimalString = (val: Decimal, places = 2): string =>
  val.toDecimalPlaces(places, Decimal.ROUND_HALF_UP).toFixed(places);

export function numberToThaiBahtText(amountStr: string): string {
  const dec = new Decimal(amountStr).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  if (dec.isNegative()) return `ลบ${numberToThaiBahtText(dec.abs().toFixed(2))}`;
  if (dec.isZero()) return 'ศูนย์บาทถ้วน';

  const digitText = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
  const unitText = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน', 'ล้าน'];

  const readIntegerGroup = (nStr: string): string => {
    const clean = nStr.replace(/^0+/, '');
    if (!clean) return '';
    let result = '';
    const len = clean.length;

    if (len > 6) {
      const high = clean.slice(0, len - 6);
      const low = clean.slice(len - 6);
      return `${readIntegerGroup(high)}ล้าน${readIntegerGroup(low)}`;
    }

    for (let i = 0; i < len; i += 1) {
      const digit = Number.parseInt(clean[i], 10);
      const pos = len - i - 1;
      if (digit === 0) continue;

      if (pos === 0 && digit === 1 && len > 1) {
        result += 'เอ็ด';
      } else if (pos === 1 && digit === 2) {
        result += 'ยี่สิบ';
      } else if (pos === 1 && digit === 1) {
        result += 'สิบ';
      } else {
        result += digitText[digit] + unitText[pos];
      }
    }
    return result;
  };

  const [intPart, fracPart = '00'] = dec.toFixed(2).split('.');
  const bahtText = readIntegerGroup(intPart);
  const satangText = readIntegerGroup(fracPart);

  if (Number.parseInt(fracPart, 10) === 0) {
    return `${bahtText || 'ศูนย์'}บาทถ้วน`;
  }
  return `${bahtText || 'ศูนย์'}บาท${satangText}สตางค์`;
}

export function calculateQuotationTotals(params: {
  items: PricedItemInput[];
  taxMode: TaxMode;
  taxRate: string | number;
  billDiscountPercent?: string | number;
  billDiscountAmount?: string | number;
  currency: CurrencyCode;
  roundingPrecision?: number;
  generateId: () => string;
}): PricingCalculationResult {
  const precision = params.roundingPrecision ?? 2;
  const taxRateDec =
    params.taxMode === 'EXEMPT'
      ? new Decimal(0)
      : new Decimal(params.taxRate).clamp(0, 100);

  let subtotalDec = new Decimal(0);
  let itemDiscountTotalDec = new Decimal(0);

  const computedItems: QuotationItemEntity[] = params.items.map((raw) => {
    const qtyDec = new Decimal(raw.qty);
    if (!qtyDec.isFinite() || qtyDec.lte(0)) {
      throw new Error(`จำนวนสินค้า "${raw.nameSnapshot}" ต้องมากกว่า 0`);
    }
    const unitPriceDec = new Decimal(raw.unitPrice);
    if (!unitPriceDec.isFinite() || unitPriceDec.lt(0)) {
      throw new Error(`ราคาต่อหน่วยของ "${raw.nameSnapshot}" ต้องไม่ติดลบ`);
    }
    const discPctDec = new Decimal(raw.discountPercent ?? 0).clamp(0, 100);

    const lineSubtotal = qtyDec.mul(unitPriceDec).toDecimalPlaces(precision, Decimal.ROUND_HALF_UP);
    const lineDiscount = lineSubtotal
      .mul(discPctDec)
      .div(100)
      .toDecimalPlaces(precision, Decimal.ROUND_HALF_UP);
    const lineTotal = Decimal.max(0, lineSubtotal.minus(lineDiscount));

    subtotalDec = subtotalDec.plus(lineSubtotal);
    itemDiscountTotalDec = itemDiscountTotalDec.plus(lineDiscount);

    return {
      id: raw.id || params.generateId(),
      productId: raw.productId ?? null,
      skuSnapshot: raw.skuSnapshot.trim(),
      nameSnapshot: raw.nameSnapshot.trim(),
      descriptionSnapshot: (raw.descriptionSnapshot ?? '').trim(),
      unitSnapshot: raw.unitSnapshot.trim(),
      qty: qtyDec.toDecimalPlaces(4, Decimal.ROUND_HALF_UP).toString(),
      unitPrice: toDecimalString(unitPriceDec, precision),
      discountPercent: toDecimalString(discPctDec, 2),
      discountAmount: toDecimalString(lineDiscount, precision),
      lineSubtotal: toDecimalString(lineSubtotal, precision),
      lineTotal: toDecimalString(lineTotal, precision),
      imageId: raw.imageId ?? null,
    };
  });

  const netAfterItemDiscount = Decimal.max(0, subtotalDec.minus(itemDiscountTotalDec));
  const billPctDec = new Decimal(params.billDiscountPercent ?? 0).clamp(0, 100);
  const fixedBillDiscDec = Decimal.max(0, new Decimal(params.billDiscountAmount ?? 0));

  let billDiscountDec = new Decimal(0);
  if (billPctDec.gt(0)) {
    billDiscountDec = netAfterItemDiscount
      .mul(billPctDec)
      .div(100)
      .toDecimalPlaces(precision, Decimal.ROUND_HALF_UP);
  } else if (fixedBillDiscDec.gt(0)) {
    billDiscountDec = Decimal.min(netAfterItemDiscount, fixedBillDiscDec).toDecimalPlaces(
      precision,
      Decimal.ROUND_HALF_UP,
    );
  }

  const netAfterAllDiscounts = Decimal.max(0, netAfterItemDiscount.minus(billDiscountDec));

  let totalBeforeTaxDec: Decimal;
  let taxAmountDec: Decimal;
  let grandTotalDec: Decimal;

  if (params.taxMode === 'EXEMPT' || taxRateDec.isZero()) {
    totalBeforeTaxDec = netAfterAllDiscounts;
    taxAmountDec = new Decimal(0);
    grandTotalDec = netAfterAllDiscounts;
  } else if (params.taxMode === 'INCLUDED') {
    const divisor = new Decimal(1).plus(taxRateDec.div(100));
    totalBeforeTaxDec = netAfterAllDiscounts
      .div(divisor)
      .toDecimalPlaces(precision, Decimal.ROUND_HALF_UP);
    taxAmountDec = netAfterAllDiscounts
      .minus(totalBeforeTaxDec)
      .toDecimalPlaces(precision, Decimal.ROUND_HALF_UP);
    grandTotalDec = netAfterAllDiscounts;
  } else {
    totalBeforeTaxDec = netAfterAllDiscounts;
    taxAmountDec = totalBeforeTaxDec
      .mul(taxRateDec)
      .div(100)
      .toDecimalPlaces(precision, Decimal.ROUND_HALF_UP);
    grandTotalDec = totalBeforeTaxDec.plus(taxAmountDec);
  }

  const grandTotalStr = toDecimalString(grandTotalDec, precision);

  return {
    items: computedItems,
    subtotal: toDecimalString(subtotalDec, precision),
    itemDiscountTotal: toDecimalString(itemDiscountTotalDec, precision),
    billDiscountPercent: toDecimalString(billPctDec, 2),
    billDiscountAmount: toDecimalString(billDiscountDec, precision),
    totalBeforeTax: toDecimalString(totalBeforeTaxDec, precision),
    taxAmount: toDecimalString(taxAmountDec, precision),
    grandTotal: grandTotalStr,
    grandTotalThaiText: params.currency === 'THB' ? numberToThaiBahtText(grandTotalStr) : '',
  };
}
