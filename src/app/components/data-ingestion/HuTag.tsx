export function HuTag({ code }: { code: string }) {
  return (
    <span style={{
      fontSize: 9,
      fontWeight: 700,
      color: "#008A4E",
      background: "#E8F5EE",
      border: "1px solid #008A4E30",
      borderRadius: 4,
      padding: "1px 6px",
    }}>
      {code}
    </span>
  );
}
