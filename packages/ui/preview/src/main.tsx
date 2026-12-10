import { StrictMode, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { IconBell, IconChat, IconPlus, IconSettings, IconTrash } from '@cove-suite/icons'
import {
  Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Checkbox,
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger, CountBadge, Dialog, DialogContent,
  DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, EmptyState, FormField, GroupedSection, IconButton, Input, Label, ListRow, NativeSelect,
  Popover, PopoverContent, PopoverTrigger, Progress, ScrollArea, SearchField, Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue, Separator, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
  Skeleton, Slider, Switch, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, Toaster, Tooltip, TooltipContent,
  TooltipProvider, TooltipTrigger,
} from '@cove-suite/ui'
import { toast } from 'sonner'
import './index.css'

const mode = new URLSearchParams(location.search).get('mode') === 'dark' ? 'dark' : 'light'
document.documentElement.className = mode

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</h2>
    <div className="flex flex-wrap items-center gap-3">{children}</div>
  </section>
)

let toastFired = false
const open = new URLSearchParams(location.search).get('open')

/** One overlay in its open state on an otherwise empty page (used for the open-state screenshots). */
function OpenStage() {
  if (open === 'toast' && !toastFired) { toastFired = true; setTimeout(() => toast.success('Settings saved', { description: 'Your changes are live.' }), 100) }
  return (
    <TooltipProvider>
      <div className="flex min-h-[420px] items-start justify-start gap-6 p-10">
        {open === 'dialog' && (
          <Dialog defaultOpen>
            <DialogContent>
              <DialogHeader><DialogTitle>Delete this chat?</DialogTitle><DialogDescription>Messages stay on other people's devices.</DialogDescription></DialogHeader>
              <div className="flex justify-end gap-2"><Button variant="outline">Cancel</Button><Button variant="destructive">Delete</Button></div>
            </DialogContent>
          </Dialog>
        )}
        {open === 'dropdown' && (
          <DropdownMenu defaultOpen modal={false}>
            <DropdownMenuTrigger asChild><Button variant="outline">Menu</Button></DropdownMenuTrigger>
            <DropdownMenuContent align="start"><DropdownMenuItem>Profile</DropdownMenuItem><DropdownMenuItem>Settings</DropdownMenuItem><DropdownMenuItem>Sign out</DropdownMenuItem></DropdownMenuContent>
          </DropdownMenu>
        )}
        {open === 'select' && (
          <Select defaultOpen defaultValue="two">
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="one">One</SelectItem><SelectItem value="two">Two</SelectItem><SelectItem value="three">Three</SelectItem></SelectContent>
          </Select>
        )}
        {open === 'tooltip' && (
          <Tooltip defaultOpen>
            <TooltipTrigger asChild><Button variant="outline">Hover target</Button></TooltipTrigger>
            <TooltipContent>Helpful hint</TooltipContent>
          </Tooltip>
        )}
      </div>
      <Toaster theme={mode} />
    </TooltipProvider>
  )
}

function App() {
  const [q, setQ] = useState('')
  return (
    <TooltipProvider>
      <div className="mx-auto max-w-5xl space-y-8 p-8">
        <h1 className="text-2xl font-semibold">Cove UI preview ({mode})</h1>

        <Section title="Button">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </Section>

        <Section title="IconButton">
          <IconButton label="Settings"><IconSettings /></IconButton>
          <IconButton label="Delete" tone="destructive"><IconTrash /></IconButton>
          <IconButton label="Add" tone="filled" size="md"><IconPlus /></IconButton>
          <span className="rounded-md bg-gradient-to-br from-slate-600 to-slate-800 p-2"><IconButton label="Notifications" tone="overlay"><IconBell /></IconButton></span>
        </Section>

        <Section title="Badge, CountBadge">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <CountBadge count={3} />
          <CountBadge count={42} tone="brand" />
          <CountBadge count={120} tone="muted" />
          <CountBadge count={7} tone="success" />
        </Section>

        <Section title="Input, Textarea, Label, FormField, NativeSelect, SearchField">
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <FormField label="Username" required hint="Letters and digits">{(c) => <Input {...c} placeholder="Your name" />}</FormField>
            <FormField label="Email" error="Enter a valid address">{(c) => <Input {...c} defaultValue="nope" />}</FormField>
            <FormField label="About">{(c) => <Textarea {...c} placeholder="A few words" />}</FormField>
            <div className="space-y-1.5">
              <Label>Native select</Label>
              <NativeSelect defaultValue="b"><option value="a">One</option><option value="b">Two</option></NativeSelect>
            </div>
            <SearchField value={q} onValueChange={setQ} clearLabel="Clear" placeholder="Search" />
          </div>
        </Section>

        <Section title="Select, Checkbox, Switch, Slider, Progress, Skeleton">
          <Select defaultValue="two">
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="one">One</SelectItem><SelectItem value="two">Two</SelectItem></SelectContent>
          </Select>
          <div className="flex items-center gap-2"><Checkbox id="c1" defaultChecked /><Label htmlFor="c1">Checked</Label></div>
          <div className="flex items-center gap-2"><Checkbox id="c2" /><Label htmlFor="c2">Unchecked</Label></div>
          <Switch defaultChecked />
          <Switch />
          <Slider defaultValue={[40]} className="w-40" />
          <Progress value={60} className="w-40" />
          <Skeleton className="h-6 w-32" />
        </Section>

        <Section title="Tabs, Separator, Avatar">
          <Tabs defaultValue="a" className="w-72">
            <TabsList><TabsTrigger value="a">Chats</TabsTrigger><TabsTrigger value="b">Calls</TabsTrigger></TabsList>
            <TabsContent value="a">Chats tab</TabsContent>
            <TabsContent value="b">Calls tab</TabsContent>
          </Tabs>
          <Separator className="w-24" />
          <Avatar><AvatarFallback>MJ</AvatarFallback></Avatar>
        </Section>

        <Section title="Card">
          <Card className="w-72">
            <CardHeader><CardTitle>Card title</CardTitle><CardDescription>Supporting text</CardDescription></CardHeader>
            <CardContent>Content on the card surface.</CardContent>
          </Card>
        </Section>

        <Section title="ListRow, GroupedSection, ScrollArea">
          <div className="w-80">
            <GroupedSection title="People" footer="Two members">
              <ListRow leading={<Avatar><AvatarFallback>AB</AvatarFallback></Avatar>} title="Ada" subtitle="Admin" trailing={<CountBadge count={2} tone="brand" />} onClick={() => {}} />
              <ListRow leading={<Avatar><AvatarFallback>LK</AvatarFallback></Avatar>} title="Linus" subtitle="Member" selected className="bg-selected-card" onClick={() => {}} />
            </GroupedSection>
          </div>
          <ScrollArea className="h-24 w-48 rounded-md border">
            <div className="space-y-1 p-3 text-sm">{Array.from({ length: 12 }, (_, i) => <div key={i}>Row {i + 1}</div>)}</div>
          </ScrollArea>
        </Section>

        <Section title="EmptyState">
          <div className="w-72 rounded-lg border"><EmptyState icon={<IconChat />} title="No chats yet" description="Start one with the plus button" action={<Button size="sm">New chat</Button>} /></div>
          <div className="w-72 rounded-lg border"><EmptyState badge icon={<IconChat />} title="Pick a chat" description="Your messages show up here" /></div>
        </Section>

        <Section title="Overlays (triggers)">
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Dialog</Button></DialogTrigger>
            <DialogContent><DialogHeader><DialogTitle>Dialog</DialogTitle><DialogDescription>Body text</DialogDescription></DialogHeader></DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild><Button variant="outline">Sheet</Button></SheetTrigger>
            <SheetContent><SheetHeader><SheetTitle>Sheet</SheetTitle><SheetDescription>Side panel</SheetDescription></SheetHeader></SheetContent>
          </Sheet>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="outline">Menu</Button></DropdownMenuTrigger>
            <DropdownMenuContent><DropdownMenuItem>Profile</DropdownMenuItem><DropdownMenuItem>Sign out</DropdownMenuItem></DropdownMenuContent>
          </DropdownMenu>
          <Popover>
            <PopoverTrigger asChild><Button variant="outline">Popover</Button></PopoverTrigger>
            <PopoverContent>Popover content</PopoverContent>
          </Popover>
          <Tooltip>
            <TooltipTrigger asChild><Button variant="outline">Tooltip</Button></TooltipTrigger>
            <TooltipContent>Helpful hint</TooltipContent>
          </Tooltip>
          <ContextMenu>
            <ContextMenuTrigger className="rounded-md border border-dashed px-4 py-2 text-sm">Right-click me</ContextMenuTrigger>
            <ContextMenuContent><ContextMenuItem>Copy</ContextMenuItem><ContextMenuItem>Delete</ContextMenuItem></ContextMenuContent>
          </ContextMenu>
          <Button variant="outline" onClick={() => toast.success('Saved')}>Toast</Button>
        </Section>
      </div>
      <Toaster theme={mode} />
    </TooltipProvider>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode>{open ? <OpenStage /> : <App />}</StrictMode>)
