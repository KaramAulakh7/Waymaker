import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/bootstrap.css";
import { useTheme } from "next-themes";

const CountryCodePicker = (props: {
  phone?: any;
  countryCode?: any;
  setPhone?: (phone: string, country: any) => void;
  setCountryCode?: (countryCode: string) => void;
  setISOCode?: (isoCode: string) => void;
  labelClassName?: string;
  label?: any;
  bgDark?: string;
  isRequired?: boolean;
  disabled?: boolean;
  error?: any;
}) => {
  const {
    phone,
    setPhone,
    countryCode,
    setCountryCode,
    setISOCode,
    isRequired = true,
    labelClassName,
    label = "Mobile Number*",
    bgDark = "#030C37",
    disabled,
    error,
  } = props;
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  console.log(countryCode, ":>>countryCode89uih");
  return (
    <div className="flex flex-col mb-4">
        {/* {label && (
        <Label
          // htmlFor={props.id}
          className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </Label>
      )}  */}
      <PhoneInput
        disabled={disabled}
        country={"us"}
        inputStyle={{
          fontSize: "14px",
          color: isDark ? "white" : "black",
          width: "100%",
          padding: "8px 6.5px 8px 60px",
          border: error ? "1px solid #ef4444" : "1px solid #030C37",
          borderRadius: "6px",
          background: isDark ? bgDark : "white",
        }}
        buttonStyle={{
          marginTop: "1px",
          height: "35px",
          borderTop: isDark ? `1px solid ${bgDark}` : "",
          borderLeft: isDark
            ? "1px solid #FFFFFF1F"
            : error
            ? "1px solid #ef4444"
            : "1px solid #D9D9D9",
          borderBottom: isDark ? `1px solid ${bgDark}` : "",
          borderRadius: "6px",
          background: isDark ? bgDark : "white",
          paddingLeft: "0px",
          zIndex: 9999,
        }}
        dropdownStyle={{
          zIndex: 10,
          borderRadius: "8px",
          maxHeight: "200px",
          overflowY: "auto",
          backgroundColor: isDark ? "#1F2937" : "#fff",
        }}
        containerClass="!w-full"
        searchPlaceholder="Search country"
        enableSearch={true}
        value={`${phone}`}
        onChange={(value: string, country: Record<string, string>) => {
          console.log(phone, ":>897uhybjvalue");
          setPhone(value, country);
          setCountryCode(`+${country.dialCode}`);
          // setISOCode(country.countryCode ? country.countryCode.toUpperCase() : "");
        }}
        inputClass={`custom-phone-input dark:!border-[#FFFFFF1F] !border-[#D9D9D9] ${
          error ? "!border-red-500" : ""
        } ${disabled && "text-gray-500 opacity-50"}`}
      />
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
};
export default CountryCodePicker;
