import type {ChapterBumperProps} from "../content/schemas";
import {TypeLockup} from "./TypeLockup";

/** Quiet index, hero title. The number is metadata, not the accent. */
export const ChapterBumper = (props: ChapterBumperProps) => {
  return <TypeLockup {...props} />;
};
