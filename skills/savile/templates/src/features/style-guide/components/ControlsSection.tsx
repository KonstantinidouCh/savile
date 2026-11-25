// Buttons, form controls, a dialog and toasts, in each of their states.

import { useState } from "react";
import { Button, IconButton } from "../../../shared/components/Button";
import { Card } from "../../../shared/components/Card";
import { Checkbox } from "../../../shared/components/Checkbox";
import { Field } from "../../../shared/components/Field";
import { Modal } from "../../../shared/components/Modal";
import { Select, type SelectOption } from "../../../shared/components/Select";
import { TextArea, TextInput } from "../../../shared/components/TextInput";
import { useToast } from "../../../shared/components/Toast";
import { GuideSection } from "./GuideSection";

const PRIORITIES: SelectOption[] = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High", description: "Reviewed within one working day" },
];

const TEAMS: SelectOption[] = ["Finance", "Legal", "Operations", "Procurement", "Sales", "Security", "Support"].map(
  (t) => ({ value: t.toLowerCase(), label: t }),
);

export function ControlsSection() {
  const toast = useToast();
  const [priority, setPriority] = useState("normal");
  const [team, setTeam] = useState("");
  const [notify, setNotify] = useState(true);
  const [open, setOpen] = useState(false);

  return (
    <>
      <GuideSection title="Buttons">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary">Submit request</Button>
          <Button>Save draft</Button>
          <Button variant="ghost">Clear filters</Button>
          <Button variant="danger">Delete</Button>
          <Button variant="primary" loading>
            Saving
          </Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <IconButton label="Add">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </IconButton>
        </div>
      </GuideSection>

      <GuideSection title="Form controls">
        <Card>
          <div className="grid max-w-3xl grid-cols-2 gap-4">
            <Field label="Title" required hint="Shown to everyone who sees the request.">
              <TextInput placeholder="A short, specific title" />
            </Field>
            <Field label="Amount" error="Enter an amount greater than zero.">
              <TextInput inputMode="decimal" defaultValue="0" />
            </Field>
            <Field label="Priority">
              <Select value={priority} onChange={setPriority} options={PRIORITIES} />
            </Field>
            <Field label="Team" hint="More than six options, so it can be searched.">
              <Select value={team} onChange={setTeam} options={TEAMS} placeholder="Choose a team" />
            </Field>
            <Field label="Reference">
              <TextInput readOnly value="REQ-000142" />
            </Field>
            <Field label="Description" className="col-span-2">
              <TextArea placeholder="What is needed, and by when?" />
            </Field>
            <Checkbox checked={notify} onChange={setNotify} label="Email me when it changes" description="One message per change." />
          </div>
        </Card>
      </GuideSection>

      <GuideSection title="Dialog and toasts">
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setOpen(true)}>Open dialog</Button>
          <Button onClick={() => toast.show("Draft saved")}>Success toast</Button>
          <Button onClick={() => toast.show("The file is larger than 10 MB. Choose a smaller file.", "error")}>
            Error toast
          </Button>
        </div>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Reject request"
          footer={
            <>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setOpen(false)}>
                Reject
              </Button>
            </>
          }
        >
          <Field label="Reason" required hint="The requester sees this.">
            <TextArea />
          </Field>
        </Modal>
      </GuideSection>
    </>
  );
}
