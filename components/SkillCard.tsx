import Image from 'next/image';

const SkillCard = ({name, img, info}: {name: string, img: string, info: string}) => {

  const isItBgDark = (param: string) => {
    if(param.toLowerCase() === "next.js" || param.toLowerCase() === "github" ){
      return true;
    }
    else {
      return false;
    }
  }

  return (
    <div className="cursor-pointer flex flex-col items-center " title={info} >
      <div className={`w-11 lg:w-14 h-11 lg:h-14 p-2 relative overflow-hidden ${isItBgDark(name) ? "rounded-full" : ""}`}>
        <div className={`w-full h-full absolute inset-0 ${isItBgDark(name) ? "rounded-full bg-white border-1 border-b-none border-[#0D1117]" : ""}`} />
        <Image 
          src={img} 
          alt={name} 
          fill 
          className={`${name.toLowerCase() === "react" ? "animate-slowspin" : ""} ${isItBgDark(name) ? "object-cover border-1px border-black" : "object-contain"} `} 
        />
      </div>
      <p className="my-1 text-sm md:text-base font-semibold capitalize">
        {name}
      </p>
    </div>
  )
}

export default SkillCard;

{/*
  component from Radix ui: I'll exchange skillCard by num 1, num 2 for learn;

num 1

import { HoverCard } from "radix-ui";

export default () => (
	<HoverCard.Root>
		<HoverCard.Trigger />
		<HoverCard.Portal>
			<HoverCard.Content>
				<HoverCard.Arrow />
			</HoverCard.Content>
		</HoverCard.Portal>
	</HoverCard.Root>
);


num 2

import * as React from "react";
import { HoverCard } from "radix-ui";
import "./styles.css";

const HoverCardDemo = () => (
	<HoverCard.Root>
		<HoverCard.Trigger asChild>
			<a
				className="ImageTrigger"
				href="https://twitter.com/radix_ui"
				target="_blank"
				rel="noreferrer noopener"
			>
				<img
					className="Image normal"
					src="https://pbs.twimg.com/profile_images/1337055608613253126/r_eiMp2H_400x400.png"
					alt="Radix UI"
				/>
			</a>
		</HoverCard.Trigger>
		<HoverCard.Portal>
			<HoverCard.Content className="HoverCardContent" sideOffset={5}>
				<div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
					<img
						className="Image large"
						src="https://pbs.twimg.com/profile_images/1337055608613253126/r_eiMp2H_400x400.png"
						alt="Radix UI"
					/>
					<div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
						<div>
							<div className="Text bold">Radix</div>
							<div className="Text faded">@radix_ui</div>
						</div>
						<div className="Text">
							Components, icons, colors, and templates for building
							high-quality, accessible UI. Free and open-source.
						</div>
						<div style={{ display: "flex", gap: 15 }}>
							<div style={{ display: "flex", gap: 5 }}>
								<div className="Text bold">0</div>{" "}
								<div className="Text faded">Following</div>
							</div>
							<div style={{ display: "flex", gap: 5 }}>
								<div className="Text bold">2,900</div>{" "}
								<div className="Text faded">Followers</div>
							</div>
						</div>
					</div>
				</div>

				<HoverCard.Arrow className="HoverCardArrow" />
			</HoverCard.Content>
		</HoverCard.Portal>
	</HoverCard.Root>
);

export default HoverCardDemo;

  */}