import { Button, Modal } from "../ui";

/** Confirm for the "Cancel all upcoming calls" menu item (C49). */
export default function CancelAllModal({ count, onCancel, onConfirm }: { count: number; onCancel: () => void; onConfirm: () => void }) {
  return (
    <Modal size="sm" backdrop="dim" onClose={onCancel} label="Cancel all upcoming calls">
      <div className="p-6">
        <h2 className="text-[20px] leading-7 font-semibold text-btn-dark">Cancel all upcoming calls?</h2>
        <p className="mt-2 text-[15px] leading-[22px] text-ink-2">{count} {count === 1 ? "call" : "calls"} will be cancelled. Everyone who booked is refunded automatically and notified.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button tone="outline" size="md" block={false} onClick={onCancel}>Keep calls</Button>
          <Button tone="live" size="md" block={false} onClick={onConfirm}>Cancel all calls</Button>
        </div>
      </div>
    </Modal>
  );
}
