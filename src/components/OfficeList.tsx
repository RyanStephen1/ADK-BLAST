import { offices } from '../content/navigation';

const OfficeList = ({ className = '' }: { className?: string }) => (
  <ul className={className}>
    {offices.map((office) => (
      <li key={office.name}>
        <h3 className="text-base!">{office.name}</h3>
        <address className="mt-2 text-[0.9375rem] not-italic leading-relaxed">
          <span className="block max-w-[17rem]">{office.address}</span>
          {office.phone && (
            <a href={`tel:${office.phone.replace(/[^+\d]/g, '')}`} className="block w-fit whitespace-nowrap py-1 hover:underline">Tel: {office.phone}</a>
          )}
          <a href={`mailto:${office.email}`} className="block w-fit break-all py-1 underline underline-offset-4 hover:decoration-2">{office.email}</a>
        </address>
      </li>
    ))}
  </ul>
);

export default OfficeList;
