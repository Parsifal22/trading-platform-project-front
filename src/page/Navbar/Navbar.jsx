import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { GripHorizontalIcon, Search } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar"
import Sidebar from "./Sidebar"

const Navbar = () => {
    return (
        <div className="px-2 py-3 border-b z-50 bg-background bg-opacity-0 sticky
        top-0 left-0 right-0 flex justify-between items-center">

            <div className="flex items-center gap-3">
                <Sheet>
                    <SheetTrigger>
                        <Button variant="ghost" size="icon" className="rounded-full h-11 w-11">
                            <GripHorizontalIcon className='h-9 w-9'/>
                        </Button>
                    </SheetTrigger>
                    <SheetContent 
                    className="w-72 border-r-0 flex flex-col justify-center" 
                    side="left">
                        <SheetHeader>
                        <SheetTitle>
                            <div className="text-3xl flex justify-center items-center gap-1">
                                <Avatar>
                                    <AvatarImage src="../../../img/crypto_avatar.png"/>
                                </Avatar>
                                <div className="class">
                                    <span className="font-bold text-green-400">Trade</span>
                                    <span>Platform</span>
                                </div>
                            </div>
                        </SheetTitle>

                        </SheetHeader>
                        <Sidebar/>
                    </SheetContent>
                </Sheet>
                <p className="text-sm lg:text-base cursor-pointer">
                    Traiding Platform
                </p>
                <div className="p-0 ml-9">
                    <Button variant="outline"
                    className="flex items-center gap-3">
                        <Search/>
                        <span>Search</span>
                    </Button>
                </div>
            </div>
            <div>
                <Avatar>
                    <AvatarFallback>
                        S
                    </AvatarFallback>
                </Avatar>
            </div>
        </div>
    )
}

export default Navbar