import { redirect } from 'next/navigation';

// TAPP 50 is no longer offered — keep old links alive.
export default function LegacyTapp50() {
  redirect('/programs');
}
