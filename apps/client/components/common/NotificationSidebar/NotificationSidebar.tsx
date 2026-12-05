"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { toNotificationContent } from "@/components/common/HeaderAccountActions/notificationContent";
import type { NotificationResponse } from "@/components/common/HeaderAccountActions/notificationsApi";
import { cn } from "@/lib/utils/cn";
import { Divider } from "../Divider/Divider";

interface NotificationSidebarProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	notifications: NotificationResponse[];
	onNotificationClick: (notificationId: string) => void;
}

const relativeTime = new Intl.RelativeTimeFormat("ko", { numeric: "always" });

const formatRelativeTime = (iso: string) => {
	const minutes = Math.round((new Date(iso).getTime() - Date.now()) / 60000);
	if (minutes > -60) return relativeTime.format(Math.min(minutes, -1), "minute");
	const hours = Math.round(minutes / 60);
	if (hours > -24) return relativeTime.format(hours, "hour");
	return relativeTime.format(Math.round(hours / 24), "day");
};

export const NotificationSidebar = ({
	open,
	onOpenChange,
	notifications,
	onNotificationClick,
}: NotificationSidebarProps) => (
	<Dialog.Root open={open} onOpenChange={onOpenChange}>
		<Dialog.Portal>
			<Dialog.Overlay className="fixed inset-0 z-overlay hidden bg-deemed min-[721px]:block" />
			<Dialog.Content
				aria-describedby={undefined}
				className="fixed inset-0 z-modal flex flex-col bg-normal outline-none min-[721px]:inset-y-7 min-[721px]:right-8 min-[721px]:left-auto min-[721px]:w-[38%] min-[721px]:min-w-100 min-[721px]:rounded-3xl min-[721px]:bg-elevate"
			>
				<div
					className={cn(
						"flex h-11 shrink-0 items-center gap-2 px-4 min-[721px]:hidden",
						notifications.length > 0 && "border-b border-stroke-lightest",
					)}
				>
					<Dialog.Close aria-label="뒤로가기" className="cursor-pointer">
						<Image src="/icons/backBtn.svg" alt="" width={24} height={24} />
					</Dialog.Close>
					<Dialog.Title className="text-body1-bold text-strong">알림</Dialog.Title>
				</div>

				<div className="hidden shrink-0 items-center justify-between px-8 pt-8 pb-6 min-[721px]:flex">
					<p className="text-display text-strong">알림</p>
					<Dialog.Close aria-label="닫기" className="cursor-pointer">
						<Image src="/icons/close.svg" alt="" width={32} height={32} />
					</Dialog.Close>
				</div>

				<ul className="flex-1 overflow-y-auto px-4 min-[721px]:px-8">
					{notifications.length === 0 && (
						<>
							<Divider thickness="thin" spacing="md" fullBleed={false} />
							<li className="flex items-center justify-center py-15 text-body1 text-lightest">
								등록된 알림이 없어요.
							</li>
							<Divider thickness="thin" spacing="md" fullBleed={false} />
						</>
					)}
					{notifications.map((notification, index) => {
						const content = toNotificationContent(notification);
						const rowClassName =
							"flex w-full cursor-pointer rounded-lg py-4 pl-4 text-left hover-row hover-lift";
						const rowContent = (
							<>
								{!notification.isRead && (
									<span className="mr-4 flex size-6 shrink-0 items-center justify-center">
										<span className="size-1.5 rounded-full bg-error" />
									</span>
								)}
								<div className="flex min-w-0 flex-col">
									<p
										className={cn(
											"text-body1-bold min-[721px]:font-semibold min-[721px]:text-[19px] min-[721px]:leading-7",
											notification.isRead ? "text-lighter" : "text-light",
										)}
									>
										{content.title}
									</p>
									<p
										className={cn(
											"text-body2 min-[721px]:text-body1",
											notification.isRead ? "text-lightest" : "text-lighter",
										)}
									>
										{content.description}
									</p>
									<p className="mt-4 text-body2 text-lightest">
										{formatRelativeTime(notification.createdAt)}
									</p>
								</div>
							</>
						);

						return (
							<Fragment key={notification.id}>
								{index === 0 && <li aria-hidden className="h-px bg-stroke-lightest" />}
								<li>
									{content.href ? (
										<Link
											href={content.href}
											onClick={() => onNotificationClick(notification.id)}
											className={rowClassName}
										>
											{rowContent}
										</Link>
									) : (
										<button
											type="button"
											onClick={() => onNotificationClick(notification.id)}
											className={rowClassName}
										>
											{rowContent}
										</button>
									)}
								</li>
								<li aria-hidden className="h-px bg-stroke-lightest" />
							</Fragment>
						);
					})}
				</ul>

				<p className="shrink-0 px-4 py-6 text-body1 text-lightest min-[721px]:px-8 min-[721px]:pt-4 min-[721px]:pb-7">
					30일이 지난 알람은 삭제됩니다.
				</p>
			</Dialog.Content>
		</Dialog.Portal>
	</Dialog.Root>
);
