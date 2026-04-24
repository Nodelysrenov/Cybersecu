import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

const schema = z.object({
  firstName: z.string().trim().min(1, "Requis").max(100),
  lastName: z.string().trim().min(1, "Requis").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().max(20).optional(),
  company: z.string().trim().max(200).optional(),
  branch: z.string().min(1, "Requis"),
  agency: z.string().optional(),
  message: z.string().trim().min(1, "Requis").max(2000),
  rgpd: z.literal(true, { errorMap: () => ({ message: "Vous devez accepter" }) }),
});

type FormData = z.infer<typeof schema>;

const branchOptions = [
  "Nodelys", "Art'compta", "Nodelys Audit", "Nodelys Bâtiment",
  "Nodelys Invest", "Nodelys Assurance", "Cyber Secu", "Général",
];

const ContactForm = ({ preselectedBranch }: { preselectedBranch?: string }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { branch: preselectedBranch || "", agency: "Sans préférence" },
  });

  const onSubmit = async (data: FormData) => {
    // Will connect to Supabase Edge Functions later
    console.log("Form data:", data);
    toast.success("Votre demande a bien été envoyée. Nous vous répondrons sous 24h.");
    reset();
  };

  const inputClass = "w-full border border-border bg-card px-4 py-2.5 rounded text-sm focus:outline-none focus:ring-2 focus:ring-accent/50";
  const labelClass = "block text-sm font-semibold mb-1";
  const errorClass = "text-xs text-destructive mt-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Prénom *</label>
          <input {...register("firstName")} className={inputClass} />
          {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Nom *</label>
          <input {...register("lastName")} className={inputClass} />
          {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Email *</label>
          <input type="email" {...register("email")} className={inputClass} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Téléphone</label>
          <input type="tel" {...register("phone")} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Société</label>
        <input {...register("company")} className={inputClass} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Branche concernée *</label>
          <select {...register("branch")} className={inputClass}>
            <option value="">Sélectionner</option>
            {branchOptions.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          {errors.branch && <p className={errorClass}>{errors.branch.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Agence préférée</label>
          <select {...register("agency")} className={inputClass}>
            <option value="Sans préférence">Sans préférence</option>
            <option value="Saint-Laurent-du-Var">Saint-Laurent-du-Var</option>
            <option value="Le Cannet">Le Cannet</option>
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass}>Message *</label>
        <textarea {...register("message")} rows={5} className={inputClass} />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>
      <div className="flex items-start gap-2">
        <input type="checkbox" {...register("rgpd")} className="mt-1" />
        <label className="text-xs text-muted-foreground">
          J'accepte que mes données soient traitées dans le cadre de ma demande, conformément à la{" "}
          <a href="/confidentialite" className="underline">politique de confidentialité</a>. *
        </label>
      </div>
      {errors.rgpd && <p className={errorClass}>{errors.rgpd.message}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-accent text-accent-foreground font-semibold py-3 rounded hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>
    </form>
  );
};

export default ContactForm;
