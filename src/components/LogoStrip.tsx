// components/ScrollingLogoStrip.tsx
export default function LogoStrip() {
  const logos = [
    "/logo/Accenture.png",
    "/logo/google.png",
    "/logo/microsoft-logo.png",
    "/logo/IBM.png",
    "/logo/oracle.png",
    "/logo/cisco.png",
    "/logo/ebpf.png",
    "/logo/atlassian.png",
    "/logo/meta.png",
    "/logo/Accenture.png",
    "/logo/google.png",
    "/logo/microsoft-logo.png",
    "/logo/IBM.png",
    "/logo/oracle.png",
    "/logo/cisco.png",
    "/logo/ebpf.png",
    "/logo/atlassian.png",
    "/logo/meta.png"
  ];

  return (
    <div className="overflow-hidden whitespace-nowrap bg-white py-4 border-t border-b">
      <div className="inline-block animate-scroll whitespace-nowrap">
        {logos.concat(logos).map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`Logo ${index}`}
            className="inline-block h-12 mx-6"
          />
        ))}
      </div>
    </div>
  );
}
