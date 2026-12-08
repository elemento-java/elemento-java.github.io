# Intl API

Elemento supports most of the classes from the [
Intl](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) JavaScript API.

In addition to the actual mappings, Elemento introduces enums, implements the builder pattern, and a fluent
API to create the options in a type-safe manner. Here are some examples (most of them following the MDN
examples):

## Collation

`Collator` compares strings in a locale-aware way. Use `compare()` directly, or `comparator()` to get a
`Comparator<String>` for sorting lists and streams.

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.Collator.collator;
import static org.jboss.elemento.intl.CollatorOptions.collatorOptions;
import static org.jboss.elemento.intl.Sensitivity.base;

console.log(collator("de").compare("ä", "z"));
// Expected output: a negative value (in German, "ä" sorts with "a")

console.log(collator("sv").compare("ä", "z"));
// Expected output: a positive value (in Swedish, "ä" sorts after "z")

var names = new ArrayList<>(List.of("Zoe", "Ärger", "Anna"));
names.sort(collator("de").comparator());
// names: "Anna", "Ärger", "Zoe"

// Compare base letters only: ignore accents and case
var baseCollator = collator("de", collatorOptions().sensitivity(base));
console.log(baseCollator.compare("a", "ä"));
// Expected output: 0

// Sort numbers in strings by their numeric value
var files = new ArrayList<>(List.of("file10", "file2", "file1"));
files.sort(collator("en", collatorOptions().numeric(true)).comparator());
// files: "file1", "file2", "file10"
```

## Date and Time Formatting

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.DateTimeFormat.dateTimeFormat;
import static org.jboss.elemento.intl.DateTimeFormatOptions.dateTimeFormatOptions;
import static org.jboss.elemento.intl.Format.full;

var date = new JsDate(2020, 11, 20, 3, 23, 16, 738);

// Specify default date formatting for language (locale)
console.log(dateTimeFormat("en-US").format(new JsDate()));
// Expected output: "12/20/2020"

// Specify a date and time format using "style" options (i.e. full, long, medium, short)
console.log(dateTimeFormat("en-GB", dateTimeFormatOptions()
        .dateStyle(full)
        .timeStyle(full)
        .timeZone("Australia/Sydney")).format(date));
// Expected output: "Sunday, 20 December 2020 at 14:23:16 GMT+11"
```

## Duration Formatting

```java
import static org.jboss.elemento.intl.Duration.duration;
import static org.jboss.elemento.intl.DurationFormat.durationFormat;
import static org.jboss.elemento.intl.DurationFormatOptions.durationFormatOptions;
import static org.jboss.elemento.intl.Format.long_;
import static org.jboss.elemento.intl.Format.narrow;
import static org.jboss.elemento.intl.Format.short_;

var duration = duration()
        .hours(1)
        .minutes(46)
        .seconds(40);

// With style set to "long" and locale "fr-FR"
durationFormat("fr-FR", durationFormatOptions().style(long_)).format(duration);
// "1 heure, 46 minutes et 40 secondes"

// With style set to "short" and locale "en"
durationFormat("en", durationFormatOptions().style(short_)).format(duration);
// "1 hr, 46 min and 40 sec"

// With style set to "narrow" and locale "pt"
durationFormat("pt", durationFormatOptions().style(narrow)).format(duration);
// "1 h 46 min 40 s"
```

## List Formatting

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.Format.long_;
import static org.jboss.elemento.intl.Format.narrow;
import static org.jboss.elemento.intl.Format.short_;
import static org.jboss.elemento.intl.Grouping.conjunction;
import static org.jboss.elemento.intl.Grouping.disjunction;
import static org.jboss.elemento.intl.Grouping.unit;
import static org.jboss.elemento.intl.ListFormat.listFormat;
import static org.jboss.elemento.intl.ListFormatOptions.listFormatOptions;

var vehicles = JsArray.of("Motorcycle", "Bus", "Car");

var formatter = listFormat("en", listFormatOptions()
        .style(long_)
        .type(conjunction));
console.log(formatter.format(vehicles));
// Expected output: "Motorcycle, Bus, and Car"

var formatter2 = listFormat("de", listFormatOptions()
        .style(short_)
        .type(disjunction));
console.log(formatter2.format(vehicles));
// Expected output: "Motorcycle, Bus oder Car"

var formatter3 = listFormat("en", listFormatOptions()
        .style(narrow)
        .type(unit));
console.log(formatter3.format(vehicles));
// Expected output: "Motorcycle Bus Car"
```

## Number Formatting

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.Format.currency;
import static org.jboss.elemento.intl.NumberFormat.numberFormat;
import static org.jboss.elemento.intl.NumberFormatOptions.numberFormatOptions;

double number = 123456.789;

console.log(numberFormat("de-DE", numberFormatOptions()
        .style(currency)
        .currency("EUR"))
        .format(number));
// Expected output: "123.456,79 €"

// The Japanese yen doesn't use a minor unit
console.log(numberFormat("ja-JP", numberFormatOptions()
        .style(currency)
        .currency("JPY"))
        .format(number));
// Expected output: "￥123,457"

// Limit to three significant digits
console.log(numberFormat("en-IN", numberFormatOptions()
        .maximumSignificantDigits(3))
        .format(number));
// Expected output: "1,23,000"
```

## Plural Rules

`PluralRules` tells you which plural form to use for a number. Many languages have more forms than the two used in
English: Polish, for instance, uses `one`, `few`, `many`, and `other`. `select()` returns the category as a string,
and `selectCategory()` returns it as a `PluralCategory` enum constant.

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.PluralRules.pluralRules;
import static org.jboss.elemento.intl.PluralRulesOptions.pluralRulesOptions;
import static org.jboss.elemento.intl.PluralType.ordinal;

var en = pluralRules("en-US");
console.log(en.select(1));
// Expected output: "one"
console.log(en.select(2));
// Expected output: "other"

var pl = pluralRules("pl");
console.log(pl.select(1));
// Expected output: "one"
console.log(pl.select(3));
// Expected output: "few"
console.log(pl.select(5));
// Expected output: "many"

// Ordinal numbers: 1st, 2nd, 3rd, 4th
var ordinals = pluralRules("en-US", pluralRulesOptions().type(ordinal));
console.log(ordinals.select(2));
// Expected output: "two"
console.log(ordinals.select(4));
// Expected output: "other"
```

`selectRange()` and `selectRangeCategory()` return the category for a range of numbers, such as "1–3 items".

::: tip Using elemento-i18n?
You rarely need `PluralRules` together with message bundles: ICU messages handle plurals with `{count, plural, ...}`.
Use `PluralRules` when you build texts outside message bundles.
:::

## Relative Time Formatting

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.Format.short_;
import static org.jboss.elemento.intl.RelativeTimeFormat.relativeTimeFormat;
import static org.jboss.elemento.intl.RelativeTimeFormatOptions.relativeTimeFormatOptions;
import static org.jboss.elemento.intl.Unit.day;
import static org.jboss.elemento.intl.Unit.quarter;
import static org.jboss.elemento.intl.When.auto;

var rtf1 = relativeTimeFormat("en", relativeTimeFormatOptions().style(short_));

console.log(rtf1.format(3, quarter));
// Expected output: "in 3 qtrs."

console.log(rtf1.format(-1, day));
// Expected output: "1 day ago"

var rtf2 = relativeTimeFormat("es", relativeTimeFormatOptions().numeric(auto));

console.log(rtf2.format(2, day));
// Expected output: "pasado mañana"
```

## Locales

`Locale` maps [Intl.Locale](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale).
It parses and builds language tags and gives access to locale information such as calendars, collations, hour
cycles, and time zones. All factory methods also accept a `Locale` instead of a string.

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.Calendar.gregory;
import static org.jboss.elemento.intl.LocaleOptions.localeOptions;

var korean = new Locale("ko", localeOptions()
        .script("Kore")
        .region("KR")
        .hourCycle(HourCycle.h23)
        .calendar(gregory));
var japanese = new Locale("ja-Jpan-JP-u-ca-japanese-hc-h12");

console.log(korean.baseName, japanese.baseName);
// Expected output: "ko-Kore-KR" "ja-Jpan-JP"

// Add the most likely script and region
console.log(new Locale("zh").maximize().baseName);
// Expected output: "zh-Hans-CN"
```

`getTextInfo()` returns the text direction of a locale (`"ltr"` or `"rtl"`), and `getWeekInfo()` returns its week
conventions. Days are numbered from 1 (Monday) to 7 (Sunday):

```java
import static elemental2.dom.DomGlobal.console;

console.log(new Locale("ar").getTextInfo().direction);
// Expected output: "rtl"

WeekInfo weekInfo = new Locale("de-DE").getWeekInfo();
console.log(weekInfo.firstDay, weekInfo.weekend);
// Expected output: 1 [6, 7]
```

`Intl` has the static helpers `getCanonicalLocales()` and `supportedValuesOf()`:

```java
import static elemental2.dom.DomGlobal.console;
import static org.jboss.elemento.intl.Category.currency;

console.log(Intl.getCanonicalLocales("EN-us"));
// Expected output: ["en-US"]

console.log(Intl.supportedValuesOf(currency));
// Expected output: ["AED", "AFN", "ALL", ...]
```

## Default Locale

Every factory method comes in two flavors: with a locale (`numberFormat("de-CH")`) and without one
(`numberFormat()`). The methods without a locale use the **default locale**, which `DefaultLocale` controls.

The rules are:

1. If no default locale is set, the methods without a locale pass no locale, and the **browser's default locale**
   applies. This is the behavior you get if you never touch `DefaultLocale`.
2. If a default locale is set, the methods without a locale use it.
3. A locale passed explicitly always wins over the default locale.

```java
import static org.jboss.elemento.intl.NumberFormat.numberFormat;

// Browser language is en-US, no default locale set
numberFormat().format(1234.5);        // "1,234.5"

DefaultLocale.set("de-CH");
numberFormat().format(1234.5);        // "1'234.5"
numberFormat("fr").format(1234.5);    // "1 234,5" (explicit locale wins)

DefaultLocale.reset();
numberFormat().format(1234.5);        // "1,234.5" (browser default again)
```

`DefaultLocale.set(...)` validates and canonicalizes the language tag (`"de-ch"` becomes `"de-CH"`). An invalid tag
such as `"de_AT"` throws an `IllegalArgumentException` immediately and keeps the previous default locale, rather than
breaking every later call to `format()`. `DefaultLocale.get()` returns the canonical tag, or an empty `Optional` if no
default locale is set.

The default locale only affects the factory methods of `elemento-intl`. Other locale-sensitive browser APIs, such as
`Date.toLocaleString()`, are not affected.

::: tip Using elemento-i18n?
`elemento-i18n` sets the default locale when it loads translations, so that numbers and dates match the language of
the UI. `elemento-intl` does not depend on `elemento-i18n` and works on its own.
:::

## Dependency

Add the following dependency to use `elemento-intl`:

```xml

<dependency>
    <groupId>org.jboss.elemento</groupId>
    <artifactId>elemento-intl</artifactId>
    <version>2.6.0</version>
</dependency>
```

In your GWT module, inherit from `org.jboss.elemento.Intl`:

```xml

<module>
    <inherits name="org.jboss.elemento.Intl"/>
</module>
```
